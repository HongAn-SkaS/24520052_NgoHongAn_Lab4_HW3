
import test from "node:test";
import assert from "node:assert/strict";
import { validateAppeal } from "./validateAppeal.js";

test("rejects empty appeal fields", () => {
  const errors = validateAppeal({
    reason: "",
    evidence: "",
    email: "",
  });

  assert.ok(errors.reason);
  assert.ok(errors.evidence);
  assert.ok(errors.email);
});

test("rejects invalid email", () => {
  const errors = validateAppeal({
    reason: "I would like to appeal this decision.",
    evidence: "Match recording and supporting screenshots.",
    email: "invalid-email",
  });

  assert.ok(errors.email);
});

test("accepts valid appeal", () => {
  const errors = validateAppeal({
    reason: "I would like to appeal this competitive decision.",
    evidence: "Match recording and supporting screenshots.",
    email: "player@example.com",
  });

  assert.deepEqual(errors, {});
});
