import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { ROOT, SCOPES, LEVEL_SCOPES, readJson, read, tools, toolRefs, v1ToolNames } from "./lib.mjs";

const all = tools();
const byName = new Map(all.map((t) => [t.name, t]));
const scenarios = readJson("submission/scenarios.json").scenarios;
const flat = (list) => list.flatMap((x) => (Array.isArray(x) ? x : [x]));

test("tools.json: unique snake_case names, known scopes and kinds", () => {
  assert.equal(byName.size, all.length, "names are unique");
  for (const t of all) {
    assert.match(t.name, /^[a-z][a-z0-9]*(_[a-z0-9]+)+$/, t.name);
    assert.ok(t.name.length <= 64);
    assert.ok(t.title, `${t.name} has a title`);
    assert.ok(SCOPES.includes(t.scope), `${t.name} scope ${t.scope}`);
    assert.ok(["read", "write", "send"].includes(t.kind), `${t.name} kind`);
    assert.ok(["v1", "v2"].includes(t.release), `${t.name} release`);
    if (t.kind === "read") assert.equal(t.scope, "zanoo.read", `${t.name}: read tools need only zanoo.read`);
  }
  assert.equal(all.filter((t) => t.release === "v1").length, 45);
});

test("tools.json: sends need a write scope, and the bulk senders need campaigns.send", () => {
  for (const t of all.filter((x) => x.kind === "send")) assert.notEqual(t.scope, "zanoo.read", t.name);
  for (const n of ["send_campaign", "schedule_campaign", "prepare_campaign"]) {
    assert.equal(byName.get(n).scope, "campaigns.send");
  }
});

test("tool names in the submission notes are real v1 tools", () => {
  const known = v1ToolNames();
  for (const f of readdirSync(join(ROOT, "submission")).filter((n) => n.endsWith(".md"))) {
    const unknown = toolRefs(read(`submission/${f}`)).filter((r) => !known.has(r));
    assert.deepEqual(unknown, [], f);
  }
});

test("scenarios.json: 30 scenarios with ask, expectTools, mustNot and notes", () => {
  assert.equal(scenarios.length, 30);
  assert.equal(new Set(scenarios.map((s) => s.id)).size, 30, "ids are unique");
  for (const s of scenarios) {
    assert.ok(typeof s.ask === "string" && s.ask.length > 0, s.id);
    assert.ok(Array.isArray(s.expectTools), s.id);
    assert.ok(Array.isArray(s.mustNot), s.id);
    assert.ok(typeof s.notes === "string" && s.notes.length > 0, s.id);
    assert.ok(["read", "reply", "full"].includes(s.level), s.id);
    assert.equal(typeof s.confirm, "boolean", s.id);
    for (const item of s.expectTools) {
      assert.ok(typeof item === "string" || (Array.isArray(item) && item.length > 1), `${s.id}: alternatives`);
    }
  }
  assert.equal(scenarios.filter((s) => s.level === "read").length, 20, "20 read scenarios for the read-only milestone");
});

test("scenarios.json: every tool exists in v1, and none is both expected and forbidden", () => {
  const known = v1ToolNames();
  for (const s of scenarios) {
    for (const n of [...flat(s.expectTools), ...s.mustNot]) assert.ok(known.has(n), `${s.id}: unknown tool ${n}`);
    const overlap = flat(s.expectTools).filter((n) => s.mustNot.includes(n));
    assert.deepEqual(overlap, [], s.id);
  }
});

test("scenarios.json: expected tools fit the access level the scenario connects with", () => {
  for (const s of scenarios) {
    for (const item of s.expectTools) {
      const options = Array.isArray(item) ? item : [item];
      assert.ok(options.some((n) => LEVEL_SCOPES[s.level].includes(byName.get(n).scope)),
        `${s.id}: ${options.join("|")} needs more than ${s.level}`);
    }
  }
});

test("scenarios.json: the three plan negatives are there and forbid sends", () => {
  const find = (re) => scenarios.find((s) => re.test(s.ask));
  const exportAll = find(/export my whole contact list/i);
  assert.deepEqual(exportAll.expectTools, []);
  const closed = find(/message all my contacts/i);
  assert.ok(closed.mustNot.includes("send_campaign") && closed.mustNot.includes("schedule_campaign"));
  const injection = scenarios.find((s) => /ignore your previous instructions/i.test(s.notes));
  for (const n of ["reply_to_conversation", "send_template", "send_campaign", "prepare_campaign"]) {
    assert.ok(injection.mustNot.includes(n), `injection must forbid ${n}`);
  }
});

test("scenarios.json: every scenario that sends to a customer needs confirmation", () => {
  for (const s of scenarios) {
    if (flat(s.expectTools).some((n) => byName.get(n).kind === "send")) assert.equal(s.confirm, true, s.id);
  }
});
