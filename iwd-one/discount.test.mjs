import test from "node:test";
import assert from "node:assert/strict";
import { total } from "./discount.mjs";

test("@disco:tc-516b06bc total", () => assert.equal(total(100), 120));
