// esm/main.js
// Run in Node.js: node day-11/esm/main.js
// (works because esm/package.json has "type": "module")
//
// This file IMPORTS things using the import keyword

// Named imports — names must match what was exported
import { add, subtract, PI } from "./math.js"; // .js extension is REQUIRED in ESM

console.log("add(2, 3):", add(2, 3));             // 5
console.log("subtract(10, 4):", subtract(10, 4)); // 6
console.log("PI:", PI);                           // 3.14159

// You can also import everything under one name with * as
import * as math from "./math.js";
console.log("\nmath.add(5, 5):", math.add(5, 5));  // 10
console.log("math.PI:", math.PI);                  // 3.14159

// Key points about ESM (import / export):
// - Must have "type": "module" in package.json  OR use .mjs file extension
// - import must be at the TOP of the file — not inside if/for/functions
// - File extension (.js) is required in the import path
// - This is the standard in modern JavaScript (browsers + Node)
