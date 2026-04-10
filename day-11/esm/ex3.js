// esm/ex3.js — solution for Exercise 3
// Run in Node.js: node day-11/esm/ex3.js

import { greet, DEFAULT_NAME } from "./greet.js"; // .js extension required in ESM

console.log(greet("Alice"));       // "Hello, Alice!"
console.log(greet(DEFAULT_NAME));  // "Hello, World!"
