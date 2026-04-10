// cjs/main.js
// Run in Node.js: node day-11/cjs/main.js
//
// This file IMPORTS things using require()

// require() returns whatever math.js put on module.exports — a plain object
const math = require("./math");

console.log("add(2, 3):", math.add(2, 3));         // 5
console.log("subtract(10, 4):", math.subtract(10, 4)); // 6
console.log("PI:", math.PI);                        // 3.14159

// You can also destructure the import — same result
const { add, PI } = require("./math");
console.log("\nDestructured add(1, 1):", add(1, 1)); // 2
console.log("Destructured PI:", PI);                 // 3.14159

// Key points about CommonJS (require / module.exports):
// - Works in ALL Node.js versions — no setup needed
// - require() is synchronous — the file is loaded immediately
// - You can require() anywhere in the code, even inside an if block
// - module.exports can be an object, a function, a class — anything
