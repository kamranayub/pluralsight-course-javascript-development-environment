# Globomantics calculator

## Stack

- Node.js with ES modules
- Plain JavaScript
- Prefer built-in Node.js modules. Ask before adding an npm package.

## Code rules

- Give every exported function a JSDoc comment with types.
- Throw a `RangeError` for invalid input. Never return `NaN` or `Infinity`.
- Only `src/index.js` writes to the console.

## Before you finish

- Add or update tests for every change in behavior.
- Run `npm test` and `npm run lint` and fix what they report.
- Never add `eslint-disable` comments to silence an error.
- List every file you changed and why.
- If Prettier flags a file, even one you didn't touch, run `npm run format` anyway to ensure all files are formatted properly.
