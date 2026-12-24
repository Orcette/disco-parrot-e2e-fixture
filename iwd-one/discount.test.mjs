import test from "node:test";
import assert from "node:assert/strict";
import { total } from "./discount.mjs";

test("@disco:tc-968b02a7 total", () => assert.equal(total(100), 120));
