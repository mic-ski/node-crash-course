// 01-syntax-errors.js
// DO NOT RUN THIS FILE — it will crash immediately.
// It exists to show you what a syntax error looks like.
//
// A syntax error means you wrote something that is not valid JavaScript.
// Node refuses to run the file at all — it does not even start.
//
// Try running it:  node day-10/01-syntax-errors.js
// You will see:    SyntaxError: Unexpected token ...

// Example 1 — missing closing bracket
// function greet(name {    // <- missing )
//   console.log("Hello", name);
// }

// Example 2 — missing quotes
// const message = Hello;   // <- should be "Hello"

// Example 3 — typo in keyword
// funtion add(a, b) {      // <- should be "function"
//   return a + b;
// }

// How to fix syntax errors:
// 1. Read the error message — it tells you the LINE NUMBER.
// 2. Look at that line (and the line above it — errors are sometimes reported one line late).
// 3. Look for: missing brackets ) ] }, missing quotes " ', typos in keywords.

// This line IS valid — it just logs a message so Node has something to run.
console.log("This file is a syntax error demo — read the comments inside.");
