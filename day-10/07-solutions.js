// 07-solutions.js — Day 10 exercise solutions
// Run in Node.js: node day-10/07-solutions.js

const fs = require("fs");

// --- Solution 1 ---
// Bug: missing closing ) on greet("Alice"
// Fixed:
console.log("--- Exercise 1 ---");
function greet(name) {
  console.log("Hello, " + name);
}
greet("Alice"); // closing ) added
greet("Bob");

// --- Solution 2 ---
// items[5] is undefined — calling .toUpperCase() on undefined causes TypeError
console.log("\n--- Exercise 2 ---");
const items = ["apple", "banana"];
try {
  console.log(items[0].toUpperCase()); // "APPLE" — fine
  console.log(items[5].toUpperCase()); // items[5] is undefined → TypeError
} catch (err) {
  console.log("Caught error:", err.message);
  // TypeError: Cannot read properties of undefined (reading 'toUpperCase')
}

// --- Solution 3 ---
// Bug: loop starts at i = 1 (skips index 0) and goes to i <= nums.length
//      which reads nums[5] on a 5-item array — that's undefined.
//      Should be: i = 0 and i < nums.length
console.log("\n--- Exercise 3 ---");
function sumArrayFixed(nums) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) { // start at 0, use < not <=
    console.log("  i:", i, "nums[i]:", nums[i], "running total:", total + nums[i]);
    total += nums[i];
  }
  return total;
}
console.log("Result:", sumArrayFixed([1, 2, 3, 4, 5])); // 15

// --- Solution 4 ---
console.log("\n--- Exercise 4 ---");
try {
  fs.readFileSync("./ghost-file.txt", "utf8"); // file does not exist
} catch (err) {
  if (err.code === "ENOENT") {
    console.log("File not found!"); // friendly message instead of crash
  } else {
    console.log("Unexpected error:", err.message);
  }
}
