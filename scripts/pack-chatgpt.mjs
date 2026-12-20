#!/usr/bin/env node
// Builds the ChatGPT plugin ZIP into dist/.
//
// The ZIP holds only what ChatGPT reads: plugin.json and mcp.json at the
// root, skills/ (taken from the Claude plugin folder plugins/zanoo/skills),
// assets/ and the licence. The rest of the Claude plugin and the repo
// tooling stay out. No dependencies: Node's zlib
// does the compression. Entries are sorted and dated 2026-01-01, so the same
// files always give the same ZIP.
//
// Usage: node scripts/pack-chatgpt.mjs [--out <dir>]

import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, sep, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { deflateRawSync, crc32 } from "node:zlib";

export const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));

const ROOT_FILES = ["plugin.json", "mcp.json", "LICENSE"];
// [folder in the repo, folder in the ZIP]. The skills live once, in the
// Claude plugin folder, and go into the ZIP at skills/.
export const SKILLS_DIR = "plugins/zanoo/skills";
const DIRS = [[SKILLS_DIR, "skills"], ["assets", "assets"]];
const IGNORED = new Set([".DS_Store", "Thumbs.db", "desktop.ini"]);

// 2026-01-01 00:00:00 in MS-DOS date/time form.
const DOS_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1;
const DOS_TIME = 0;

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    if (IGNORED.has(name) || name.startsWith(".")) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

/** The source path in the repo of a ZIP entry name. */
export function sourceOf(name) {
  for (const [from, to] of DIRS) if (name.startsWith(`${to}/`)) return `${from}/${name.slice(to.length + 1)}`;
  return name;
}

/** The files that go in the ChatGPT ZIP, as their names in the ZIP (forward slashes). */
export function packageFiles(root = ROOT) {
  const files = [];
  for (const f of ROOT_FILES) {
    if (!existsSync(join(root, f))) throw new Error(`Missing ${f} at the plugin root.`);
    files.push(f);
  }
  for (const [from, to] of DIRS) {
    const full = join(root, from);
    if (!existsSync(full)) throw new Error(`Missing ${from}/ in the repo.`);
    for (const f of walk(full)) files.push(`${to}/${relative(full, f).split(sep).join("/")}`);
  }
  return files.sort();
}

/** Checks that the manifest's own references point at files in the package. */
export function checkReferences(files, root = ROOT) {
  const manifest = JSON.parse(readFileSync(join(root, "plugin.json"), "utf8"));
  const openai = manifest.extensions?.["com.openai"] ?? {};
  const refs = [openai.onboardingSkill, openai.interface?.composerIcon, openai.interface?.logo,
    openai.interface?.composerIconDark, openai.interface?.logoDark].filter(Boolean);
  const have = new Set(files);
  const missing = refs.map((r) => r.replace(/^\.\//, "")).filter((r) => !have.has(r));
  if (missing.length) throw new Error(`plugin.json points at files not in the package: ${missing.join(", ")}`);
  const mcp = JSON.parse(readFileSync(join(root, "mcp.json"), "utf8"));
  const servers = Object.keys(mcp.mcpServers ?? {});
  if (servers.length !== 1) throw new Error(`mcp.json must declare exactly one server (found ${servers.length}).`);
  return manifest;
}

/** Builds a ZIP archive (deflate) from [{ name, data }] entries. */
export function buildZip(entries) {
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, "utf8");
    const compressed = deflateRawSync(data, { level: 9 });
    const crc = crc32(data);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4); // version needed
    local.writeUInt16LE(0x0800, 6); // UTF-8 names
    local.writeUInt16LE(8, 8); // deflate
    local.writeUInt16LE(DOS_TIME, 10);
    local.writeUInt16LE(DOS_DATE, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(compressed.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    locals.push(local, nameBuf, compressed);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE((3 << 8) | 20, 4); // made by: Unix, 2.0
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(DOS_TIME, 12);
    central.writeUInt16LE(DOS_DATE, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(compressed.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30); // extra
    central.writeUInt16LE(0, 32); // comment
    central.writeUInt16LE(0, 34); // disk
    central.writeUInt16LE(0, 36); // internal attributes
    central.writeUInt32LE((0o100644 << 16) >>> 0, 38); // -rw-r--r--
    central.writeUInt32LE(offset, 42);
    centrals.push(central, nameBuf);

    offset += local.length + nameBuf.length + compressed.length;
  }
  const centralBuf = Buffer.concat(centrals);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralBuf.length, 12);
  end.writeUInt32LE(offset, 16);
  end.writeUInt16LE(0, 20);
  return Buffer.concat([...locals, centralBuf, end]);
}

/** Packs the plugin and returns { file, files, bytes }. */
export function pack({ root = ROOT, outDir = join(root, "dist") } = {}) {
  const files = packageFiles(root);
  const manifest = checkReferences(files, root);
  const zip = buildZip(files.map((name) => ({ name, data: readFileSync(join(root, sourceOf(name))) })));
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, `${manifest.name}-chatgpt-${manifest.version}.zip`);
  writeFileSync(file, zip);
  return { file, files, bytes: zip.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const i = process.argv.indexOf("--out");
  const outDir = i > -1 ? resolve(process.argv[i + 1]) : undefined;
  try {
    const { file, files, bytes } = pack(outDir ? { outDir } : {});
    console.log(`Packed ${files.length} files (${bytes} bytes) into ${relative(process.cwd(), file) || file}`);
  } catch (err) {
    console.error(`Could not pack the ChatGPT plugin: ${err.message}`);
    process.exit(1);
  }
}
