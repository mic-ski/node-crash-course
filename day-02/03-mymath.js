// 03-mymath.js
// This file is a MODULE — it is not meant to be run directly.
// It will be loaded by 04-require-demo.js using require().

// Define a simple function
function add(a, b) {
  return a + b; // returns a number
}

// module.exports → whatever you put here becomes available
// to any file that require()-s this file.
// Think of it as: "what does this file hand over?"
module.exports = add;

// Only ONE thing is exported here (the add function itself).
// The file that requires this will receive that function directly.
