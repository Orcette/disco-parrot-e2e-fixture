import test from "node:test";
import assert from "node:assert/strict";
import { total } from "./cart.mjs";

test("@disco:tc-79ee3058 total", () => assert.equal(total(100), 120));
test("@disco:tc-d1d5b2f3 total", () => assert.equal(total(100), 120));
