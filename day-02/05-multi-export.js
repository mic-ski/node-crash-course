// 05-multi-export.js
// This file is a MODULE — load it with require() from 06-require-multi.js
// Topic: exporting multiple things using an object

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

// To export multiple things, set module.exports to an OBJECT.
// An object uses { key: value } syntax.
// Each key becomes the name you'll use when importing.
module.exports = {
  add: add,         // key "add"   → the add function
  subtract: subtract, // key "subtract" → the subtract function
  multiply: multiply, // key "multiply" → the multiply function
};

// Shorthand (works the same when key name matches variable name):
// module.exports = { add, subtract, multiply };
