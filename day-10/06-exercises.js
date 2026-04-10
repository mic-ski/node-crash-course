// 06-exercises.js — Day 10 exercises
// Run in Node.js: node day-10/06-exercises.js

// --- Exercise 1 ---
// The code below has a bug. Read the error message Node gives you,
// then fix it.
//
// function greet(name) {
//   console.log("Hello, " + name)
// }
// greet("Alice"
// greet("Bob");

// --- Exercise 2 ---
// The code below crashes at runtime. Wrap it in a try/catch,
// catch the error, and log its message instead of crashing.
//
// const items = ["apple", "banana"];
// console.log(items[0].toUpperCase()); // works fine
// console.log(items[5].toUpperCase()); // crashes — why?

// --- Exercise 3 ---
// Use console.log() to debug this broken function.
// It should return the total of all numbers in the array,
// but it returns the wrong answer. Add logs to find the bug.
//
function sumArray(nums) {
  let total = 0;
  for (let i = 1; i <= nums.length; i++) { // <- bug is here somewhere
    total += nums[i];
  }
  return total;
}
// Expected: 15   (1+2+3+4+5)
// console.log(sumArray([1, 2, 3, 4, 5]));

// --- Exercise 4 ---
// Try to read a file that does not exist.
// Catch the error and check if err.code === "ENOENT".
// Log a friendly message like "File not found!" instead of crashing.

// Your code here:
