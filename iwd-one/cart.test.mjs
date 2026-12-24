import test from "node:test";
import assert from "node:assert/strict";
import { total } from "./cart.mjs";

test("@disco:tc-19e3bcee total", () => assert.equal(total(100), 120));
test("@disco:tc-b908a6b5 total", () => assert.equal(total(100), 120));
