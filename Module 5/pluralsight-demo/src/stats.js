/**
 * Returns the average of a list of numbers.
 * @param {number[]} values
 * @returns {number}
 */
export function average(values) {
  if (values.length === 0) {
    throw new RangeError("average needs at least one value");
  }
  let total = 0;
  for (const value of values) {
    total += value;
  }
  return total / values.length;
}

/**
 * Returns value as a percentage of total.
 * @param {number} value
 * @param {number} total
 * @returns {number}
 */
export function percent(value, total) {
  const ratio = value / total;
  return ratio * 100;
}
