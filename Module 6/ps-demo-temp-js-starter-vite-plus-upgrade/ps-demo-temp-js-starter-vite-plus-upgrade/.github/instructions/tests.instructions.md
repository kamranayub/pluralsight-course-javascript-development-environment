---
description: Use when creating or updating tests
applyTo: "test/**/*.test.js"
---

# Writing tests

- Use Vitest through Vite+: import `describe`, `it`, and `expect` from `vite-plus/test` (not `vitest`).
- One behavior per test, named after the behavior.
- Cover edge cases (empty, zero, negative, boundary values) and invalid input.
- Run just the file you changed: `npx vp test test/<file>.test.js`
