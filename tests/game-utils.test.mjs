import test from "node:test";
import assert from "node:assert/strict";

import {
  addPairScore,
  didWinRound,
  haveSameImage,
  remainingLivesAfterMismatch,
  shuffleItems,
} from "../game-utils.mjs";

test("shuffleItems preserves all cards and never mutates the original array", () => {
  const source = ["a", "b", "c", "d"];
  const shuffled = shuffleItems(source, () => 0);

  assert.deepEqual(source, ["a", "b", "c", "d"]);
  assert.deepEqual(shuffled, ["b", "c", "d", "a"]);
  assert.deepEqual([...shuffled].sort(), [...source].sort());
});

test("shuffleItems handles edge cases and out-of-range random samples", () => {
  assert.deepEqual(shuffleItems([]), []);
  assert.deepEqual(shuffleItems(["only"]), ["only"]);
  assert.deepEqual(shuffleItems([1, 2, 3], () => 1), [1, 2, 3]);
  assert.deepEqual(shuffleItems([1, 2, 3], () => Number.NaN), [3, 2, 1]);
});

test("only equal, non-empty image sources form a match", () => {
  assert.equal(haveSameImage("animal.png", "animal.png"), true);
  assert.equal(haveSameImage(" animal.png ", "animal.png"), true);
  assert.equal(haveSameImage("animal.png", "other.png"), false);
  assert.equal(haveSameImage("", ""), false);
  assert.equal(haveSameImage(null, null), false);
});

test("round is won only after every pair is matched", () => {
  assert.equal(didWinRound(10, 20), true);
  assert.equal(didWinRound(9, 20), false);
  assert.equal(didWinRound(10, 19), false);
  assert.equal(didWinRound(0, 0), false);
});

test("pair scoring is consistent and handles invalid totals", () => {
  assert.equal(addPairScore(0), 200);
  assert.equal(addPairScore(400), 600);
  assert.equal(addPairScore(Number.NaN), 200);
  assert.equal(addPairScore(100, Number.NaN), 100);
});

test("a mismatch consumes one heart without going below zero", () => {
  assert.equal(remainingLivesAfterMismatch(3), 2);
  assert.equal(remainingLivesAfterMismatch(1), 0);
  assert.equal(remainingLivesAfterMismatch(0), 0);
  assert.equal(remainingLivesAfterMismatch(-2), 0);
  assert.equal(remainingLivesAfterMismatch(Number.NaN), 0);
});
