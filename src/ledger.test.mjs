import assert from "node:assert/strict";
import { test } from "node:test";
import { summarizeReceipts } from "./ledger.mjs";

test("adds up the durations", () => {
  assert.deepEqual(summarizeReceipts([{ durationMs: 2 }, { durationMs: 3 }]), { count: 2, durationMs: 5 });
});
