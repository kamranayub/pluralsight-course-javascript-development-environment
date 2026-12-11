/**
 * Builds a greeting for the given name.
 *
 * @param {string} name - The name to greet.
 * @returns {string} The greeting, for example `Hello, Ada!`.
 * @throws {TypeError} If `name` is not a string.
 * @throws {RangeError} If `name` is empty or only whitespace.
 */
export function greet(name) {
  if (typeof name !== "string") {
    throw new TypeError("greet expects name to be a string");
  }
  if (name.trim() === "") {
    throw new RangeError("greet expects a non-empty name");
  }
  return `Hello, ${name.trim()}!`;
}
