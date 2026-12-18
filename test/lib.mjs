// Small helpers shared by the tests. No dependencies.

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { ROOT } from "../scripts/pack-chatgpt.mjs";

export { ROOT };
export const MCP_URL = "https://mcp.zanoo.in/mcp";
export const SKILL_NAMES = [
  "campaign-planner",
  "inbox-triage",
  "lead-follow-up",
  "whatsapp-template-writer",
  "zanoo-getting-started",
];
export const SCOPES = [
  "zanoo.read", "inbox.reply", "contacts.write", "leads.write",
  "templates.write", "campaigns.send", "flows.run", "knowledge.write",
];
/** Scopes each access level grants. */
export const LEVEL_SCOPES = {
  read: ["zanoo.read"],
  reply: ["zanoo.read", "inbox.reply", "contacts.write", "leads.write"],
  full: SCOPES,
};

export const read = (path) => readFileSync(join(ROOT, path), "utf8");
export const readJson = (path) => JSON.parse(read(path));

export function tools() {
  return readJson("tools.json").tools;
}
export function v1ToolNames() {
  return new Set(tools().filter((t) => t.release === "v1").map((t) => t.name));
}

/** Parses the simple YAML front matter of a SKILL.md: `key: value` lines between `---` fences. */
export function frontMatter(text) {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text.replace(/\r\n/g, "\n"));
  if (!m) return null;
  const data = {};
  for (const line of m[1].split("\n")) {
    if (!line.trim()) continue;
    const kv = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line);
    if (!kv) throw new Error(`Front matter line not understood: ${line}`);
    let value = kv[2].trim();
    if (/^(["']).*\1$/.test(value)) value = value.slice(1, -1);
    data[kv[1]] = value;
  }
  return { data, body: m[2] };
}

/** Tool names written in backticks, such as `list_conversations` (lowercase snake case only). */
export function toolRefs(text) {
  return [...text.matchAll(/`([a-z][a-z0-9]*(?:_[a-z0-9]+)+)`/g)].map((m) => m[1]);
}

/** Every file in the repo except .git, node_modules and dist, as forward-slash relative paths. */
export function repoFiles(dir = ROOT) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if ([".git", "node_modules", "dist"].includes(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...repoFiles(full));
    else out.push(relative(ROOT, full).split(sep).join("/"));
  }
  return out.sort();
}

/** Width and height of a PNG, or null when the bytes aren't a PNG. */
export function pngSize(buf) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 24 || !buf.subarray(0, 8).equals(sig) || buf.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

/** WCAG contrast ratio between two #RRGGBB colours. */
export function contrast(a, b) {
  const lum = (hex) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** A strict https URL: no credentials, no fragment. */
export function isHttpsUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === "https:" && !u.username && !u.password && !u.hash;
  } catch {
    return false;
  }
}
