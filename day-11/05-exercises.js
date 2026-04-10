// 05-exercises.js — Day 11 exercises
// Run in Node.js: node day-11/05-exercises.js

// --- Exercise 1 (CJS) ---
// Create a file called cjs/greet.js that exports two things:
//   - a function called greet(name) that returns "Hello, <name>!"
//   - a constant called DEFAULT_NAME with value "World"
// Then in cjs/ex1.js, require() it and log:
//   greet("Alice")    → "Hello, Alice!"
//   greet(DEFAULT_NAME) → "Hello, World!"

// --- Exercise 2 (CJS) ---
// Create a file called cjs/calculator.js that exports a single object:
//   { add, subtract, multiply }
// Then in cjs/ex2.js, require() just add and multiply using destructuring,
// and log the results of add(3, 4) and multiply(3, 4).

// --- Exercise 3 (ESM) ---
// Inside the esm/ folder (which already has "type":"module"),
// create esm/greet.js that uses named exports for:
//   - greet(name) → returns "Hello, <name>!"
//   - DEFAULT_NAME = "World"
// Then in esm/ex3.js, import them and log the same results as Exercise 1.

// --- Exercise 4 (reading) ---
// Answer these questions (no code needed):
// 1. What file change makes a folder use ESM instead of CJS?
// 2. In ESM, do you need the .js extension in import paths?
// 3. Can you use require() inside a for loop? Can you use import inside one?
// 4. What does module.exports = myFunction mean? (single export — not an object)

// Your code for exercises 1–3 goes in the cjs/ and esm/ folders.
// Exercise 4 — write your answers in the Q&A section of day11-lesson.md.
