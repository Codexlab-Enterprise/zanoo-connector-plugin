import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { inflateRawSync, crc32 } from "node:zlib";
import { pack, packageFiles, checkReferences, sourceOf } from "../scripts/pack-chatgpt.mjs";
import { ROOT } from "./lib.mjs";

/** Reads a ZIP's central directory and returns [{ name, data }] (deflate or stored). */
function unzip(buf) {
  const end = buf.length - 22;
  assert.equal(buf.readUInt32LE(end), 0x06054b50, "end of central directory");
  const count = buf.readUInt16LE(end + 10);
  let p = buf.readUInt32LE(end + 16);
  const out = [];
  for (let i = 0; i < count; i++) {
    assert.equal(buf.readUInt32LE(p), 0x02014b50);
    const method = buf.readUInt16LE(p + 10);
    const crc = buf.readUInt32LE(p + 16);
    const size = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28);
    const extra = buf.readUInt16LE(p + 30);
    const comment = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
    const lNameLen = buf.readUInt16LE(local + 26);
    const lExtra = buf.readUInt16LE(local + 28);
    const start = local + 30 + lNameLen + lExtra;
    const raw = buf.subarray(start, start + size);
    const data = method === 8 ? inflateRawSync(raw) : Buffer.from(raw);
    assert.equal(crc32(data), crc, `${name} crc`);
    out.push({ name, data });
    p += 46 + nameLen + extra + comment;
  }
  return out;
}

const tmp = () => mkdtempSync(join(tmpdir(), "zanoo-pack-"));

test("the ZIP holds only the ChatGPT package, with plugin.json at the root", () => {
  const files = packageFiles();
  assert.ok(files.includes("plugin.json") && files.includes("mcp.json") && files.includes("LICENSE"));
  assert.ok(files.some((f) => f.startsWith("skills/") && f.endsWith("/SKILL.md")));
  assert.ok(files.some((f) => f.startsWith("assets/")));
  for (const f of files) {
    assert.doesNotMatch(f, /^\.|\/\./, `no dotfiles: ${f}`);
    assert.ok(/^(plugin\.json|mcp\.json|LICENSE|skills\/|assets\/)/.test(f), `unexpected ${f}`);
  }
});

test("pack writes a valid ZIP whose files match the repo byte for byte", () => {
  const out = tmp();
  try {
    const { file, files } = pack({ outDir: out });
    assert.match(file, /zanoo-chatgpt-\d+\.\d+\.\d+.*\.zip$/);
    const entries = unzip(readFileSync(file));
    assert.deepEqual(entries.map((e) => e.name), files);
    for (const e of entries) assert.ok(e.data.equals(readFileSync(join(ROOT, sourceOf(e.name)))), e.name);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});

test("pack gives the same bytes every time", () => {
  const a = tmp();
  const b = tmp();
  try {
    const one = readFileSync(pack({ outDir: a }).file);
    const two = readFileSync(pack({ outDir: b }).file);
    assert.ok(one.equals(two));
  } finally {
    rmSync(a, { recursive: true, force: true });
    rmSync(b, { recursive: true, force: true });
  }
});

test("pack refuses a manifest that points at a missing file", () => {
  const root = tmp();
  try {
    for (const p of ["plugin.json", "mcp.json", "LICENSE"]) cpSync(join(ROOT, p), join(root, p));
    mkdirSync(join(root, "plugins/zanoo/skills/zanoo-getting-started"), { recursive: true });
    cpSync(join(ROOT, "plugins/zanoo/skills/zanoo-getting-started/SKILL.md"), join(root, "plugins/zanoo/skills/zanoo-getting-started/SKILL.md"));
    mkdirSync(join(root, "assets"));
    writeFileSync(join(root, "assets", "readme.txt"), "no icons here");
    assert.throws(() => checkReferences(packageFiles(root), root), /assets\/icon\.png/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
