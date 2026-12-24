import test from "node:test";
import assert from "node:assert/strict";
import { total } from "./cart.mjs";

test("@disco:tc-fa28b6c7 total", () => assert.equal(total(100), 120));
test("@disco:tc-af1d15b8 total", () => assert.equal(total(100), 120));
