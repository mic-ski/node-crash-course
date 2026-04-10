// 05-debug-with-log.js
// Run in Node.js: node day-10/05-debug-with-log.js
//
// console.log() is your most important debugging tool.
// This file shows how to use it effectively.

// --- Tip 1: Label your logs ---
// Bad:
//   console.log(user);         // what is this?
// Good:
//   console.log("user:", user); // clear label + value

const user = { name: "Alice", age: 30 };
console.log("user:", user); // logs the whole object nicely

// --- Tip 2: Log multiple values at once ---
const a = 10;
const b = 20;
console.log("a:", a, "b:", b, "sum:", a + b);

// --- Tip 3: console.log inside loops to see each step ---
const scores = [88, 42, 95, 61];
let total = 0;
for (let i = 0; i < scores.length; i++) {
  total += scores[i];
  console.log("After index", i, "→ total so far:", total);
}
// This shows you EXACTLY where the total goes wrong if you have a bug.

// --- Tip 4: Log before AND after a function call ---
function double(n) {
  return n * 2;
}
const input = 7;
console.log("Input to double():", input);       // before
const result = double(input);
console.log("Output from double():", result);    // after

// --- Tip 5: console.error() — same as console.log but prints to stderr ---
// Use it for errors so they stand out / can be filtered separately.
console.error("This is an error message (goes to stderr)");
// In a terminal, stderr is usually still shown — but tools can separate them.

// --- Tip 6: typeof — check what data type a value actually is ---
const mystery = "42"; // looks like a number, but it's a string!
console.log("mystery value:", mystery);
console.log("mystery type:", typeof mystery); // "string"
// This helps you spot bugs like: "42" + 1 === "421" (not 43)

// --- Tip 7: JSON.stringify() to log nested objects cleanly ---
const order = { id: 1, items: ["coffee", "cake"], paid: true };
// console.log(order) works fine in Node, but in some environments:
console.log("order (stringified):", JSON.stringify(order, null, 2));
//  null = no filter, 2 = indent with 2 spaces
//  Output:
//  {
//    "id": 1,
//    "items": ["coffee", "cake"],
//    "paid": true
//  }
