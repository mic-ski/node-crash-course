// 04-require-demo.js
// Run with: node 04-require-demo.js
// Topic: require() — how to load another module into your file

// require() loads a file and returns whatever that file set as module.exports.
// './' means "look in the same folder as this file".
// No need to write the .js extension (Node adds it automatically).
const add = require("./03-mymath"); // add is now the function from mymath

// add is a function (because that's what 03-mymath.js exported)
console.log(typeof add); // → 'function'

// Use it like any normal function
const result = add(3, 5);
console.log("3 + 5 =", result); // → 3 + 5 = 8

// require() runs the target file once and caches the result.
// If you require the same file again, Node reuses the cached version.
