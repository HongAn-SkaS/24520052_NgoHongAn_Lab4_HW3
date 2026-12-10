
import test from "node:test";
import assert from "node:assert/strict";
import { computeMatrix } from "./computeMatrix.js";

test("returns null for missing dossier", () => {
  assert.equal(computeMatrix(null), null);
});

test("calculates proportionality correctly", () => {
  const result = computeMatrix({
    incident: {
      evidenceScore: 80,
      impactScore: 60,
      penaltyScore: 70,
    },
  });

  assert.equal(result.proportionalityScore, 100);
  assert.equal(result.assessment, "PROPORTIONAL");
});

test("handles zero penalty without division by zero", () => {
  const result = computeMatrix({
    incident: {
      evidenceScore: 50,
      impactScore: 50,
      penaltyScore: 0,
    },
  });

  assert.equal(result.proportionalityScore, 100);
  assert.equal(result.assessment, "PROPORTIONAL");
});
