import test from "node:test";
import assert from "node:assert/strict";
import { total } from "./cart.mjs";

test("@disco:tc-3efb3418 total", () => assert.equal(total(100), 120));
test("@disco:tc-6c25fb76 total", () => assert.equal(total(100), 120));
