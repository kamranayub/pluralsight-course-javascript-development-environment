import { greet } from "./greet.js";

console.log(greet(process.env.GREETING || "world"));
