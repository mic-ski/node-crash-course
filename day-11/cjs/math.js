// cjs/math.js
// CommonJS module — the original Node.js module system
// Run in Node.js (no special setup needed)
//
// This file EXPORTS things using module.exports

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

const PI = 3.14159;

// module.exports is a plain object.
// Whatever you put on it becomes available to whoever require()s this file.
module.exports = {
  add,       // shorthand for add: add
  subtract,  // shorthand for subtract: subtract
  PI,        // shorthand for PI: PI
};
