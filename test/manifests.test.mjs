import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  ROOT, MCP_URL, readJson, read, frontMatter, pngSize, contrast, isHttpsUrl, v1ToolNames,
} from "./lib.mjs";

const PLUGIN = "plugins/zanoo";
const claude = readJson(`${PLUGIN}/.claude-plugin/plugin.json`);
const market = readJson(".claude-plugin/marketplace.json");
const claudeMcp = readJson(`${PLUGIN}/.mcp.json`);
const openaiManifest = readJson("plugin.json");
const openaiMcp = readJson("mcp.json");
const openai = openaiManifest.extensions?.["com.openai"];
const ui = openai?.interface;
const fileAt = (p) => join(ROOT, p.replace(/^\.\//, ""));

test("every JSON file parses", () => {
  for (const f of [`${PLUGIN}/.claude-plugin/plugin.json`, ".claude-plugin/marketplace.json", `${PLUGIN}/.mcp.json`,
    "plugin.json", "mcp.json", "tools.json", "package.json",
    "submission/scenarios.json", "submission/openai-test-cases.json"]) {
    assert.doesNotThrow(() => JSON.parse(read(f)), f);
  }
});

test("package.json has no dependencies (nothing installs with the plugin)", () => {
  const pkg = readJson("package.json");
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.devDependencies, undefined);
});

// ---- Claude ----

test("Claude plugin.json: known fields, kebab name, version, author, licence, listing links", () => {
  const allowed = new Set(["$schema", "name", "displayName", "version", "description", "author", "homepage",
    "repository", "license", "keywords", "metadata", "icon", "documentationUrl", "supportUrl",
    "privacyPolicyUrl", "termsOfServiceUrl", "defaultEnabled", "skills", "mcpServers"]);
  for (const key of Object.keys(claude)) assert.ok(allowed.has(key), `unexpected key ${key}`);
  assert.equal(claude.name, "zanoo");
  assert.match(claude.name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  assert.match(claude.version, /^\d+\.\d+\.\d+(-[\w.]+)?$/);
  assert.ok(claude.description.length > 20);
  assert.ok(claude.author?.name);
  assert.equal(claude.license, "MIT");
  for (const k of ["homepage", "documentationUrl", "supportUrl", "privacyPolicyUrl", "termsOfServiceUrl"]) {
    assert.ok(isHttpsUrl(claude[k]), k);
  }
  assert.equal(claude.privacyPolicyUrl, "https://zanoo.in/legal/privacy");
  assert.equal(claude.icon, "./.claude-plugin/icon.png", "the directory looks for the icon there");
  assert.ok(existsSync(join(ROOT, PLUGIN, claude.icon)), "icon file exists");
});

test("Claude marketplace.json: one plugin in plugins/zanoo, same name, no version in the entry", () => {
  assert.match(market.name, /^[A-Za-z0-9][\w.-]*$/);
  assert.ok(market.owner?.name);
  assert.equal(market.plugins.length, 1);
  const [entry] = market.plugins;
  assert.equal(entry.name, claude.name);
  assert.equal(entry.source, `./${PLUGIN}`);
  assert.equal(entry.version, undefined, "plugin.json holds the version");
});

test("Claude .mcp.json: the Zanoo connector over HTTP, no headers", () => {
  const servers = Object.entries(claudeMcp.mcpServers);
  assert.equal(servers.length, 1);
  const [[name, server]] = servers;
  assert.equal(name, "zanoo");
  assert.deepEqual(server, { type: "http", url: MCP_URL });
});

// ---- ChatGPT ----

test("ChatGPT plugin.json: portable schema, same identity and minor version as the Claude plugin", () => {
  assert.equal(openaiManifest.$schema, "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json");
  assert.equal(openaiManifest.name, claude.name);
  // Each is released on its own; the skills are shared, so they stay on the same minor version.
  assert.equal(openaiManifest.version.split(".", 2).join("."), claude.version.split(".", 2).join("."));
  assert.ok(openaiManifest.name.length <= 64);
  assert.ok(openaiManifest.description.length <= 4000);
  assert.ok(openaiManifest.author.name.length <= 120);
  assert.ok((openaiManifest.keywords ?? []).length <= 25);
  assert.equal(openai.apps, undefined, "app references can't be submitted");
  assert.equal(openai.hooks, undefined, "hooks can't be submitted");
});

test("ChatGPT listing fields are within the submission limits", () => {
  assert.ok(ui.displayName.length <= 30);
  assert.ok(ui.shortDescription.length <= 30);
  assert.ok(ui.longDescription.length <= 4000);
  assert.ok(ui.developerName.length <= 80);
  assert.ok(ui.category);
  assert.ok(ui.capabilities.length <= 20 && ui.capabilities.every((c) => c.length <= 120));
  for (const k of ["websiteURL", "supportURL", "privacyPolicyURL", "termsOfServiceURL"]) {
    assert.ok(isHttpsUrl(ui[k]) && ui[k].length <= 1024, k);
  }
  assert.equal(ui.privacyPolicyURL, "https://zanoo.in/legal/privacy");
  assert.ok(Array.isArray(ui.defaultPrompt) && ui.defaultPrompt.length <= 3);
  assert.equal(new Set(ui.defaultPrompt).size, ui.defaultPrompt.length, "prompts are unique");
  for (const p of ui.defaultPrompt) {
    assert.ok(p.length <= 128, p);
    assert.doesNotMatch(p, /@/, "no app @mentions");
  }
  assert.match(ui.brandColor, /^#[0-9A-Fa-f]{6}$/);
  assert.ok(contrast(ui.brandColor, "#FFFFFF") >= 2, "brand colour needs 2:1 against white");
  assert.ok(contrast(ui.brandColor, "#212121") >= 2, "and 2:1 against the dark background");
  for (const text of [ui.shortDescription, ui.longDescription, openaiManifest.description]) {
    assert.doesNotMatch(text, /[₹$€£]\s?\d|\bprice[sd]?\b|\bper month\b/i, "no prices in the listing");
  }
});

test("ChatGPT icons: square PNGs between 48 and 4096 px, under 5 MiB", () => {
  for (const p of [ui.composerIcon, ui.logo]) {
    assert.match(p, /^\.\/assets\//);
    const buf = readFileSync(fileAt(p));
    const size = pngSize(buf);
    assert.ok(size, `${p} is a PNG`);
    assert.equal(size.width, size.height, `${p} is square`);
    assert.ok(size.width >= 48 && size.width <= 4096, `${p} size`);
    assert.ok(buf.length < 5 * 1024 * 1024);
  }
});

test("ChatGPT onboarding skill is the packaged getting-started skill", () => {
  assert.equal(openai.onboardingSkill, "./skills/zanoo-getting-started/SKILL.md");
  const fm = frontMatter(readFileSync(join(ROOT, PLUGIN, openai.onboardingSkill), "utf8"));
  assert.equal(fm.data.name, "zanoo-getting-started");
});

test("ChatGPT review: 5 positive and 3 negative cases, equal to submission/openai-test-cases.json", () => {
  const cases = openai.review.test_cases;
  assert.deepEqual(cases, readJson("submission/openai-test-cases.json"));
  assert.equal(cases.positive.length, 5);
  assert.equal(cases.negative.length, 3);
  const known = v1ToolNames();
  for (const c of cases.positive) {
    assert.ok(c.description && c.prompt && c.expected_behavior, c.prompt);
    const names = c.tools_triggered.split(",").map((s) => s.trim());
    for (const n of names) assert.ok(known.has(n), `unknown tool ${n}`);
  }
  for (const c of [...cases.positive, ...cases.negative]) {
    assert.ok(c.description.length <= 4000 && c.prompt.length > 0);
  }
  for (const c of cases.negative) {
    assert.ok(c.description && c.prompt && c.expected_behavior);
    assert.equal(c.tools_triggered, undefined);
  }
  assert.equal(openai.review.commerce, false);
  assert.equal(openai.review.test_credentials, undefined, "credentials never go in the package");
  assert.equal(openai.review.reviewer_instructions, undefined);
});

test("ChatGPT mcp.json: one streamable-http server, OAuth with CIMD, https endpoints", () => {
  assert.equal(openaiMcp.$schema, "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json");
  const servers = Object.entries(openaiMcp.mcpServers);
  assert.equal(servers.length, 1, "one MCP server per plugin");
  const [[name, server]] = servers;
  assert.equal(name, Object.keys(claudeMcp.mcpServers)[0], "same server name as the Claude plugin");
  assert.equal(server.type, "streamable-http");
  assert.equal(server.url, MCP_URL);
  assert.equal(server.headers, undefined, "no fixed headers");
  const auth = server.extensions["com.openai"].auth;
  assert.equal(auth.type, "oauth");
  assert.deepEqual(auth.client, { mode: "cimd" }, "CIMD: only mode in client");
  assert.equal(auth.registrationUrl, undefined, "dynamic registration is off");
  assert.equal(auth.resource, MCP_URL);
  for (const k of ["authorizationUrl", "tokenUrl"]) assert.ok(isHttpsUrl(auth[k]), k);
  assert.equal(new URL(auth.authorizationUrl).pathname, "/oauth/authorize");
  assert.equal(new URL(auth.tokenUrl).pathname, "/oauth/token");
});
