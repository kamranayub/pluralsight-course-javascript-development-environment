# js-starter

A starter template for Node.js projects using ES modules and the [Vite+](https://viteplus.dev) toolchain: Vitest for tests, Oxlint for linting and type checking, and Oxfmt for formatting. All tool configuration lives in `vite.config.ts`.

## Use this template

1. Copy this folder (or use it as a GitHub template) and rename the project in `package.json`.
2. Replace `src/greet.js` and `test/greet.test.js` with your own code.
3. Update this README and `AGENTS.md` for your project.

## Setup

Requires [Node.js](https://nodejs.org/en/download) LTS (`^22.18.0 || ^24.11.0 || >=26.0.0`). The version is set in `.nvmrc`, which both `nvm use` and the optional [global `vp` CLI](https://viteplus.dev/guide/global-cli) read.

```sh
npm install
cp .env.example .env
```

## Scripts

| Command              | What it does                                      |
| -------------------- | ------------------------------------------------- |
| `npm start`          | Run `src/index.js` (loads `.env` if any)          |
| `npm run dev`        | Run with file watching                            |
| `npm test`           | Run tests with `vp test` (Vitest)                 |
| `npm run test:watch` | Run tests in watch mode                           |
| `npm run lint`       | Lint and type check with `vp lint` (`lint:fix`)   |
| `npm run format`     | Format with `vp fmt` (`format:check`)             |
| `npm run check`      | Check formatting, lint, and type check, then test |

With the global `vp` CLI installed, you can call the tools directly, for example `vp check` or `vp test`.

## Project layout

```text
src/            application code (index.js is the entry point)
test/           tests (*.test.js)
vite.config.ts  Vite+ config for tests, lint, and format
.github/        Copilot instructions, skills, and CI workflow
.vscode/        editor settings and recommended extensions
AGENTS.md       guidance for AI coding agents (CLAUDE.md imports it)
```
