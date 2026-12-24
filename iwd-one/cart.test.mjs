import test from "node:test";
import assert from "node:assert/strict";
import { total } from "./cart.mjs";

test("@disco:tc-6d68139d total", () => assert.equal(total(100), 120));
test("@disco:tc-adcf7ef8 total", () => assert.equal(total(100), 120));
