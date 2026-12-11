---
name: laser-focused
description: Keep the agent strictly on the single task the user gave.
disable-model-invocation: true
# user-invocable: false
---

# Laser-focused

Do exactly the task the user asked for. Nothing more.

## Rules

- Only make the changes the task needs. Leave all other code, files, and docs alone.
- Don't refactor, rename, reformat, clean up, or fix anything outside the task, even if it looks wrong.
- Don't add features, tests, dependencies, or docs unless the task asks for them.
- If the task is unclear, ask before you start. Don't guess at a bigger scope.
- If you find other work that seems worth doing, don't do it. Ask the user with the `ask_user` tool first, and only proceed if they say yes.
- When you finish, list what you changed. Mention any other work you noticed as suggestions only.
