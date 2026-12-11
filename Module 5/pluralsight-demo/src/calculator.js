/**
 * Adds two numbers.
 *
 * @param {number} a - The first addend.
 * @param {number} b - The second addend.
 * @returns {number} The sum `a + b`.
 * @throws {RangeError} If either argument is not a finite number, or if the result overflows.
 */
export function add(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new RangeError("add expects finite numbers");
  }
  const result = a + b;
  if (!Number.isFinite(result)) {
    throw new RangeError("add result is out of range");
  }
  return result;
}

/**
 * Subtracts the second number from the first.
 *
 * @param {number} a - The minuend.
 * @param {number} b - The subtrahend.
 * @returns {number} The difference `a - b`.
 * @throws {RangeError} If either argument is not a finite number, or if the result overflows.
 */
export function subtract(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new RangeError("subtract expects finite numbers");
  }
  const result = a - b;
  if (!Number.isFinite(result)) {
    throw new RangeError("subtract result is out of range");
  }
  return result;
}

/**
 * Multiplies two numbers.
 *
 * @param {number} a - The first factor.
 * @param {number} b - The second factor.
 * @returns {number} The product `a * b`.
 * @throws {RangeError} If either argument is not a finite number, or if the result overflows.
 */
export function multiply(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new RangeError("multiply expects finite numbers");
  }
  const result = a * b;
  if (!Number.isFinite(result)) {
    throw new RangeError("multiply result is out of range");
  }
  return result;
}

/**
 * Divides the first number by the second.
 *
 * @param {number} a - The dividend.
 * @param {number} b - The divisor. Must not be zero.
 * @returns {number} The quotient `a / b`.
 * @throws {RangeError} If either argument is not a finite number, or if `b` is zero.
 */
export function divide(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new RangeError("divide expects finite numbers");
  }
  if (b === 0) {
    throw new RangeError("Cannot divide by zero");
  }
  return a / b;
}
