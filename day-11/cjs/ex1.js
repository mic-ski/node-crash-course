// cjs/ex1.js — solution for Exercise 1
// Run in Node.js: node day-11/cjs/ex1.js

const { greet, DEFAULT_NAME } = require("./greet"); // destructure from the exported object

console.log(greet("Alice"));        // "Hello, Alice!"
console.log(greet(DEFAULT_NAME));   // "Hello, World!"
