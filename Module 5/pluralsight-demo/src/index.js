import { parseArgs } from "node:util";
import { add, subtract, multiply, divide } from "./calculator.js";
import { average } from "./stats.js";

const { values, positionals } = parseArgs({
  options: { op: { type: "string", default: "add" } },
  allowPositionals: true,
});

if (values.op === "average") {
  console.log(average(positionals));
} else {
  const [a, b] = positionals.map(Number);
  switch (values.op) {
    case "add":
      console.log(add(a, b));
      break;
    case "subtract":
      console.log(subtract(a, b));
      break;
    case "multiply":
      console.log(multiply(a, b));
      break;
    case "divide":
      console.log(divide(a, b));
      break;
    default:
      throw new RangeError(`Operation '${values.op}' not supported.`);
  }
}
