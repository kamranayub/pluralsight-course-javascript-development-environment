import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

/** @param {string[]} args */
function run(args) {
  return execFileSync(process.execPath, ["src/index.js", ...args], {
    encoding: "utf8",
    env: { ...process.env, NO_COLOR: "1", FORCE_COLOR: "0" },
  }).trim();
}

test("averages the numbers you pass in", () => {
  assert.equal(run(["--op", "average", "10", "20"]), "15");
});
