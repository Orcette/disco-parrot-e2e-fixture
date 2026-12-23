import test from "node:test";
import assert from "node:assert/strict";
import { total } from "./cart.mjs";

test("@disco:tc-5ce016e7 cart total includes tax", () => assert.equal(total(100), 120));
