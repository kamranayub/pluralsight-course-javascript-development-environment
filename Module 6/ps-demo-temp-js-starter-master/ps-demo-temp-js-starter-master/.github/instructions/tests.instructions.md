---
description: Use when creating or updating tests
applyTo: "test/**/*.test.js"
---

# Writing tests

- Use the built-in test runner and `node:assert/strict`.
- One behavior per test, named after the behavior.
- Cover edge cases (empty, zero, negative, boundary values) and invalid input.
- Run just the file you changed: `node --test test/<file>.test.js`
