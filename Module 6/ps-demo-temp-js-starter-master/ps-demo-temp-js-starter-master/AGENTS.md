# Project guide for agents

## Stack

- Node.js (version in `.nvmrc`) with ES modules
- Plain JavaScript with JSDoc types (`jsconfig.json` configures editor IntelliSense)
- Built-in `node:test` runner, ESLint, and Prettier
- Prefer built-in Node.js modules. Ask before adding an npm package.

## Layout

- `src/` – application code. `src/index.js` is the entry point.
- `test/` – tests, named `<module>.test.js`.
- Configuration is read from environment variables. Document every variable in `.env.example`. Never commit `.env`.

## Code rules

- Give every exported function a JSDoc comment with types.
- Throw a `RangeError` (or another specific `Error` subclass) for invalid input. Never return `NaN` or `Infinity`.
- Only `src/index.js` writes to the console.

## Before you finish

- Add or update tests for every change in behavior.
- Run `npm run check` (lint, format check, and tests) and fix what it reports.
- Never add `eslint-disable` comments to silence an error.
- If Prettier flags a file, even one you didn't touch, run `npm run format`.
- List every file you changed and why.
