import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { greet } from "../src/greet.js";

describe("greet", () => {
  it("greets the given name", () => {
    assert.equal(greet("Ada"), "Hello, Ada!");
  });

  it("trims surrounding whitespace from the name", () => {
    assert.equal(greet("  Ada  "), "Hello, Ada!");
  });

  it("throws a RangeError for an empty or blank name", () => {
    assert.throws(() => greet(""), RangeError);
    assert.throws(() => greet("   "), RangeError);
  });

  it("throws a TypeError when the name is not a string", () => {
    assert.throws(() => greet(undefined), TypeError);
    assert.throws(() => greet(42), TypeError);
  });
});
