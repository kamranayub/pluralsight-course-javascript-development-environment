export function add(a, b) {
  const result = a + b;
  return result;
}

export function subtract(a, b) {
  const result = a - b;
  return result;
}

export function multiply(a, b) {
  const result = a * b;
  return result;
}

export function divide(a, b) {
  if (b === 0) {
    throw new RangeError("Cannot divide by zero");
  }
  return a / b;
}
