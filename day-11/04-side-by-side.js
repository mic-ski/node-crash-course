// 04-side-by-side.js
// Run in Node.js: node day-11/04-side-by-side.js
//
// A direct comparison of CJS and ESM syntax — same task, two styles.
// This file uses CJS so it runs without extra config.

console.log("=== CommonJS (CJS) ===\n");

console.log("EXPORT (in math.js):");
console.log(`
  function add(a, b) { return a + b; }
  const PI = 3.14159;

  module.exports = { add, PI };
`);

console.log("IMPORT (in main.js):");
console.log(`
  const { add, PI } = require("./math");

  // or: const math = require("./math");
  //     math.add(1,2)
`);

console.log("\n=== ES Modules (ESM) ===\n");

console.log("EXPORT (in math.js):  — needs  \"type\": \"module\"  in package.json");
console.log(`
  export function add(a, b) { return a + b; }
  export const PI = 3.14159;
`);

console.log("IMPORT (in main.js):");
console.log(`
  import { add, PI } from "./math.js";   // .js required

  // or: import * as math from "./math.js";
  //     math.add(1,2)
`);

console.log("\n=== Key differences ===\n");
const table = [
  ["Feature",               "CommonJS (require)",          "ESM (import)"],
  ["Syntax",                "require() / module.exports",  "import / export"],
  ["Where",                 "Any Node.js version",         "Node 12+ / all browsers"],
  ["Enable it",             "Default in Node",             '"type":"module" or .mjs'],
  ["import at top only?",   "No — anywhere in code",       "Yes — top of file only"],
  ["File extension needed?","No  require('./math')",        "Yes  import './math.js'"],
  ["Used in course so far", "Yes (Days 2–8)",              "Awareness only"],
];
table.forEach(row => {
  console.log(row[0].padEnd(26), "|", row[1].padEnd(32), "|", row[2]);
});
