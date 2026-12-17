import assert from "node:assert/strict";
import { test } from "node:test";
import { grade, makePair, inOrder } from "./practice.mjs";

test("grade counts exact answers and reports correctness per question", () => {
  assert.deepEqual(grade([1, 0, 2], [1, 2, 2]), { correct: [true, false, true], score: 2 });
});

test("an unanswered quiz scores zero, and a new attempt is graded independently", () => {
  assert.deepEqual(grade([1, 0], {}), { correct: [false, false], score: 0 });
  assert.deepEqual(grade([1, 0], [1, 0]), { correct: [true, true], score: 2 });
});

test("matching adds only a correct, unpaired word without changing earlier matches", () => {
  const matched = Object.freeze(["suno"]);
  assert.equal(makePair(matched, "telo", "suno"), matched);
  assert.equal(makePair(matched, "suno", "suno"), matched);
  assert.equal(makePair(matched, null, null), matched);
  assert.deepEqual(makePair(matched, "telo", "telo"), ["suno", "telo"]);
  assert.deepEqual(matched, ["suno"]);
});

test("sentence ordering requires all words in the exact order", () => {
  const sentence = ["soweli", "li", "moku", "e", "kili"];
  assert.equal(inOrder(sentence, sentence), true);
  assert.equal(inOrder(sentence, ["soweli", "moku", "li", "e", "kili"]), false);
  assert.equal(inOrder(sentence, ["soweli", "li"]), false);
  assert.equal(inOrder(sentence, [...sentence, "kili"]), false);
});
