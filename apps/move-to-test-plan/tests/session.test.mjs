import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { session } from "../session.mjs";

describe("sessions", () => {
  it("a session keeps its user", () => assert.equal(session("ann").user, "ann"));
});
