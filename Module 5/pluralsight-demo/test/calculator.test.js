import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { add, subtract, multiply, divide } from "../src/calculator.js";

describe("add", () => {
  it("adds two positive numbers", () => {
    assert.equal(add(5, 3), 8);
  });

  it("handles negative numbers", () => {
    assert.equal(add(-4, -6), -10);
    assert.equal(add(-4, 6), 2);
  });

  it("returns the other operand when adding zero", () => {
    assert.equal(add(0, 7), 7);
    assert.equal(add(7, 0), 7);
  });

  it("adds decimals within floating-point tolerance", () => {
    assert.ok(Math.abs(add(0.1, 0.2) - 0.3) < Number.EPSILON);
  });

  it("returns zero when adding a number and its negation", () => {
    assert.equal(add(12, -12), 0);
  });

  it("returns zero when adding zero to zero", () => {
    assert.equal(add(0, 0), 0);
  });

  it("adds the largest safe integer to one without rounding", () => {
    assert.equal(add(Number.MAX_SAFE_INTEGER, 1), 2 ** 53);
  });

  it("throws a RangeError for non-finite input", () => {
    assert.throws(() => add(NaN, 2), RangeError);
    assert.throws(() => add(2, Infinity), RangeError);
  });

  it("throws a RangeError when an operand is a numeric string", () => {
    assert.throws(() => add("6", 2), RangeError);
    assert.throws(() => add(6, "2"), RangeError);
  });

  it("throws a RangeError when an operand is missing", () => {
    assert.throws(() => add(6), RangeError);
    assert.throws(() => add(undefined, 2), RangeError);
  });

  it("throws a RangeError when the sum overflows", () => {
    assert.throws(() => add(Number.MAX_VALUE, Number.MAX_VALUE), RangeError);
  });
});

describe("subtract", () => {
  it("subtracts the second number from the first", () => {
    assert.equal(subtract(7, 5), 2);
  });

  it("returns a negative result when the second number is larger", () => {
    assert.equal(subtract(5, 7), -2);
  });

  it("handles negative numbers", () => {
    assert.equal(subtract(-4, -6), 2);
  });

  it("returns zero when subtracting a number from itself", () => {
    assert.equal(subtract(9, 9), 0);
  });

  it("returns the first operand when subtracting zero", () => {
    assert.equal(subtract(7, 0), 7);
  });

  it("returns the negated second operand when the first is zero", () => {
    assert.equal(subtract(0, 7), -7);
  });

  it("subtracts decimals within floating-point tolerance", () => {
    assert.ok(Math.abs(subtract(0.3, 0.1) - 0.2) < Number.EPSILON * 4);
  });

  it("throws a RangeError for non-finite input", () => {
    assert.throws(() => subtract(NaN, 2), RangeError);
    assert.throws(() => subtract(2, -Infinity), RangeError);
  });

  it("throws a RangeError when an operand is a numeric string", () => {
    assert.throws(() => subtract("6", 2), RangeError);
    assert.throws(() => subtract(6, "2"), RangeError);
  });

  it("throws a RangeError when an operand is missing", () => {
    assert.throws(() => subtract(6), RangeError);
    assert.throws(() => subtract(undefined, 2), RangeError);
  });

  it("throws a RangeError when the difference overflows", () => {
    assert.throws(
      () => subtract(-Number.MAX_VALUE, Number.MAX_VALUE),
      RangeError,
    );
  });
});

describe("multiply", () => {
  it("multiplies two positive numbers", () => {
    assert.equal(multiply(4, 3), 12);
  });

  it("returns a negative result when one operand is negative", () => {
    assert.equal(multiply(-4, 3), -12);
  });

  it("returns a positive result when both operands are negative", () => {
    assert.equal(multiply(-4, -3), 12);
  });

  it("returns zero when an operand is zero", () => {
    assert.equal(multiply(0, 7), 0);
    assert.equal(multiply(7, 0), 0);
  });

  it("returns the other operand when multiplying by one", () => {
    assert.equal(multiply(1, 9), 9);
  });

  it("multiplies decimals within floating-point tolerance", () => {
    assert.ok(Math.abs(multiply(0.1, 3) - 0.3) < Number.EPSILON);
  });

  it("throws a RangeError for non-finite input", () => {
    assert.throws(() => multiply(NaN, 2), RangeError);
    assert.throws(() => multiply(2, Infinity), RangeError);
  });

  it("throws a RangeError when an operand is a numeric string", () => {
    assert.throws(() => multiply("6", 2), RangeError);
    assert.throws(() => multiply(6, "2"), RangeError);
  });

  it("throws a RangeError when an operand is missing", () => {
    assert.throws(() => multiply(6), RangeError);
    assert.throws(() => multiply(undefined, 2), RangeError);
  });

  it("throws a RangeError when the product overflows", () => {
    assert.throws(() => multiply(Number.MAX_VALUE, 2), RangeError);
  });
});

describe("divide", () => {
  it("divides the first number by the second", () => {
    assert.equal(divide(8, 2), 4);
  });

  it("returns a fractional result when not evenly divisible", () => {
    assert.equal(divide(7, 2), 3.5);
  });

  it("handles negative numbers", () => {
    assert.equal(divide(-9, 3), -3);
    assert.equal(divide(-9, -3), 3);
  });

  it("returns zero when the dividend is zero", () => {
    assert.equal(divide(0, 5), 0);
  });

  it("returns a repeating decimal close to one third", () => {
    assert.ok(Math.abs(divide(1, 3) - 1 / 3) < Number.EPSILON);
  });

  it("returns the dividend when dividing by one", () => {
    assert.equal(divide(-42, 1), -42);
  });

  it("returns a value equal to the dividend when dividing by negative one", () => {
    assert.equal(divide(42, -1), -42);
  });

  it("throws a RangeError when dividing by negative zero", () => {
    assert.throws(() => divide(5, -0), RangeError);
  });

  it("throws a RangeError when dividing zero by zero", () => {
    assert.throws(() => divide(0, 0), RangeError);
  });

  it("throws a RangeError when dividing by zero", () => {
    assert.throws(() => divide(5, 0), RangeError);
  });

  it("throws a RangeError for non-finite input", () => {
    assert.throws(() => divide(NaN, 2), RangeError);
    assert.throws(() => divide(2, Infinity), RangeError);
  });

  it("throws a RangeError when an operand is a numeric string", () => {
    assert.throws(() => divide("6", 2), RangeError);
    assert.throws(() => divide(6, "2"), RangeError);
  });

  it("throws a RangeError when an operand is missing", () => {
    assert.throws(() => divide(6), RangeError);
    assert.throws(() => divide(undefined, 2), RangeError);
  });
});
