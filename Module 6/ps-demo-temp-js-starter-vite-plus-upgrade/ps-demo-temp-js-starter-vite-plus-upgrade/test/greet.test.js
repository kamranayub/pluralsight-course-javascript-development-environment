import { describe, expect, it } from "vite-plus/test";
import { greet } from "../src/greet.js";

describe("greet", () => {
  it("greets the given name", () => {
    expect(greet("Ada")).toBe("Hello, Ada!");
  });

  it("trims surrounding whitespace from the name", () => {
    expect(greet("  Ada  ")).toBe("Hello, Ada!");
  });

  it("throws a RangeError for an empty or blank name", () => {
    expect(() => greet("")).toThrow(RangeError);
    expect(() => greet("   ")).toThrow(RangeError);
  });

  it("throws a TypeError when the name is not a string", () => {
    // @ts-expect-error -- invalid input on purpose
    expect(() => greet(undefined)).toThrow(TypeError);
    // @ts-expect-error -- invalid input on purpose
    expect(() => greet(42)).toThrow(TypeError);
  });
});
