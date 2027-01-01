import assert from "node:assert";
import { clampNumber, sanitizeDecision, weightedScore, buildMarkdown } from "../src/logic.js";
assert.equal(clampNumber(2000000), 1000000);
assert.equal(clampNumber(-50), 0);
assert.equal(clampNumber("nope"), 0);
assert.equal(clampNumber(Infinity), 0);
const { decision, notes } = sanitizeDecision({ title: "T",
  criteria: [{ name: "Impact", weight: 2000000 }, { name: "Risk", weight: -3 }],
  options: [{ name: "A", scores: [99, -1] }, { name: "B", scores: [3, "x"] }] });
assert.equal(decision.criteria[0].weight, 1000);
assert.equal(decision.criteria[1].weight, 0);
assert.deepEqual(decision.options[0].scores, [5, 1]);
assert.ok(notes.length >= 4, "limits explained, not silent");
assert.ok(Number.isFinite(weightedScore([99, NaN], [2000000, Infinity])));
const md = buildMarkdown(decision);
assert.ok(!/NaN|Infinity/.test(md));
console.log("decisionlog edge tests passed");
