// 06-require-multi.js
// Run with: node 06-require-multi.js
// Topic: importing an object with multiple exports

// require() returns the whole object that was exported
const math = require("./05-multi-export");

// math is now an object: { add: fn, subtract: fn, multiply: fn }
console.log(typeof math);       // → 'object'
console.log(Object.keys(math)); // → [ 'add', 'subtract', 'multiply' ]

// Access each function using dot notation (object.key)
console.log(math.add(10, 4));      // → 14
console.log(math.subtract(10, 4)); // → 6
console.log(math.multiply(10, 4)); // → 40

// You can also "destructure" — pull out just what you need.
// This is like unpacking in Python: add, subtract = math["add"], math["subtract"]
const { add, subtract } = require("./05-multi-export");
console.log(add(1, 2));      // → 3
console.log(subtract(9, 3)); // → 6
