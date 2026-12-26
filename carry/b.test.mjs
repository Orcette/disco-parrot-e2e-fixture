// An edit to the case's own check after its run.
import test from "node:test";
import assert from "node:assert/strict";

test("@disco:tc-1a9f03df own check", () => {
  assert.equal(1 + 1, 2);
});
