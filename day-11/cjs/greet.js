// cjs/greet.js — solution for Exercise 1
// Run in Node.js: node day-11/cjs/ex1.js

function greet(name) {
  return "Hello, " + name + "!"; // returns a string (not logs it)
}

const DEFAULT_NAME = "World"; // a constant string

// Export both — the importer can pick what they need
module.exports = { greet, DEFAULT_NAME };
