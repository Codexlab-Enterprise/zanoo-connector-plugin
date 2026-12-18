// This repo is public. These checks keep private details out of it.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { ROOT, repoFiles, readJson } from "./lib.mjs";

const SELF = "test/public-safety.test.mjs";
const TEXT = /\.(md|json|mjs|js|txt|svg)$|^(LICENSE|\.gitignore)$/;
const files = repoFiles().filter((f) => f !== SELF);
const texts = files.filter((f) => TEXT.test(f.split("/").pop())).map((f) => [f, readFileSync(join(ROOT, f), "utf8")]);

test("no email addresses", () => {
  for (const [f, text] of texts) {
    const hits = text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g);
    assert.equal(hits, null, `${f}: ${hits}`);
  }
});

test("only public Zanoo hosts", () => {
  const allowed = new Set(["zanoo.in", "mcp.zanoo.in", "app.zanoo.in", "api.zanoo.in"]);
  for (const [f, text] of texts) {
    for (const [host] of text.matchAll(/\b(?:[a-z0-9-]+\.)*zanoo\.in\b/gi)) {
      assert.ok(allowed.has(host.toLowerCase()), `${f}: ${host}`);
    }
  }
});

test("the API host appears only as the OAuth endpoints in mcp.json", () => {
  for (const [f, text] of texts) {
    for (const m of text.matchAll(/https:\/\/api\.zanoo\.in(\/[^\s"'`)]*)?/g)) {
      assert.equal(f, "mcp.json", `${f}: ${m[0]}`);
      assert.match(m[1] ?? "", /^\/oauth\/(authorize|token)$/, m[0]);
    }
  }
});

test("no internal hosts, routes, infrastructure or secrets", () => {
  const banned = [
    /localhost/i, /\b127\.0\.0\.1\b/, /\b(?:\d{1,3}\.){3}\d{1,3}\b/, /staging/i,
    /\/internal\//i, /x-internal/i, /x-zanoo-/i, /\/api\/(?:v1|whatsapp|analytics|teams)\b/i,
    /\bgateway\b/i, /\bredis\b/i, /\bmongo/i, /coolify/i, /contabo/i, /traefik/i,
    /JWT_SECRET/, /INTERNAL_API_KEY/, /MCP_SIGNIN_/, /PRIVATE KEY/, /\bsk-[A-Za-z0-9]{10,}/,
    /zk_live_/, /\bpassword\s*[:=]\s*["']?[A-Za-z0-9!#%^&_-]{6,}/i,
  ];
  for (const [f, text] of texts) {
    for (const re of banned) assert.doesNotMatch(text, re, `${f} matches ${re}`);
  }
});

test("no OS junk, lockfiles or large files in the plugin folder", () => {
  for (const f of files) {
    const base = f.split("/").pop();
    assert.ok(![".DS_Store", "Thumbs.db", "desktop.ini"].includes(base), f);
    assert.ok(!["package-lock.json", "npm-shrinkwrap.json", "yarn.lock", "pnpm-lock.yaml", "bun.lock", ".npmrc"].includes(base), f);
    const size = statSync(join(ROOT, f)).size;
    if (!/\.(png|jpe?g|webp|gif)$/.test(f)) assert.ok(size < 256 * 1024, `${f} is ${size} bytes`);
  }
  assert.ok(files.length <= 512);
});

test("the ChatGPT package carries no reviewer credentials", () => {
  const review = readJson("plugin.json").extensions["com.openai"].review;
  const text = JSON.stringify(review).toLowerCase();
  assert.ok(!("test_credentials" in review) && !("reviewer_instructions" in review));
  assert.doesNotMatch(text, /password\s*[:=]/);
});
