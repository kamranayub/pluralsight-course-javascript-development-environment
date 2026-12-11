# js-starter

A starter template for Node.js projects using ES modules, the built-in test runner, ESLint, and Prettier.

## Use this template

1. Copy this folder (or use it as a GitHub template) and rename the project in `package.json`.
2. Replace `src/greet.js` and `test/greet.test.js` with your own code.
3. Update this README and `AGENTS.md` for your project.

## Setup

Requires [Node.js](https://nodejs.org/en/download) LTS. With nvm, run `nvm use` to pick the version in `.nvmrc`.

```sh
npm install
cp .env.example .env
```

## Scripts

| Command              | What it does                             |
| -------------------- | ---------------------------------------- |
| `npm start`          | Run `src/index.js` (loads `.env` if any) |
| `npm run dev`        | Run with file watching                   |
| `npm test`           | Run tests with `node --test`             |
| `npm run test:watch` | Run tests in watch mode                  |
| `npm run lint`       | Lint with ESLint (`lint:fix` to fix)     |
| `npm run format`     | Format with Prettier (`format:check`)    |
| `npm run check`      | Lint, check formatting, and test         |

## Project layout

```text
src/        application code (index.js is the entry point)
test/       tests (*.test.js)
.github/    Copilot instructions and skills
.vscode/    editor settings and recommended extensions
AGENTS.md   guidance for AI coding agents (CLAUDE.md imports it)
```
