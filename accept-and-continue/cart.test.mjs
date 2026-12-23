import test from "node:test";
import assert from "node:assert/strict";
import { total } from "./cart.mjs";

test("@disco:tc-8f885f77 cart total includes tax", () => assert.equal(total(100), 120));
