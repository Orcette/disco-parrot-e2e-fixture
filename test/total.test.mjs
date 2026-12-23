import assert from "node:assert/strict";
import test from "node:test";

import { total } from "../src/total.mjs";

test("total sums numbers and returns zero for an empty array", () => {
  assert.equal(total([1, 2, 3]), 6);
  assert.equal(total([]), 0);
});
