// cjs/ex2.js — solution for Exercise 2
// Run in Node.js: node day-11/cjs/ex2.js
//
// Destructuring means we pull out only what we need.
// subtract is in calculator.js but we don't import it here — that's fine.

const { add, multiply } = require("./calculator");

console.log("add(3, 4):", add(3, 4));           // 7
console.log("multiply(3, 4):", multiply(3, 4)); // 12
