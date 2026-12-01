import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { rebate } from "../rebates.mjs";

describe("vendor rebates", () => {
  it("a rebate is 2% of the invoice total", () => assert.equal(rebate(1000), 20));
});
