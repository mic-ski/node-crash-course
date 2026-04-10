// 04-common-errors.js
// Run in Node.js: node day-10/04-common-errors.js
//
// A tour of the most common Node.js errors beginners hit.

const fs = require("fs");

// --- Error 1: MODULE NOT FOUND ---
// Happens when require() can't find the file or package
//
// require("./doesNotExist")
// Error: Cannot find module './doesNotExist'
//
// Causes:
//  - typo in the path
//  - forgot to run npm install
//  - wrong relative path (./ vs ../)
//
// Fix: check the path, check node_modules/ exists, run npm install

console.log("--- Simulating common errors safely ---\n");

// --- Error 2: Cannot read properties of undefined ---
// The classic "undefined is not an object"
const data = {}; // empty object — no "user" property
// console.log(data.user.name); // <- CRASH: data.user is undefined

// Safe fix — check if it exists:
const userName = data.user ? data.user.name : "no user found";
console.log("Username:", userName); // "no user found"

// --- Error 3: File not found (fs) ---
// fs.readFileSync throws if the file does not exist
try {
  fs.readFileSync("./ghost-file.txt", "utf8");
} catch (err) {
  // err.code is a short string code that tells you what went wrong
  if (err.code === "ENOENT") {
    // ENOENT = "Error NO ENTry" — Unix-speak for "file not found"
    console.log("File error: file does not exist (ENOENT)");
  } else {
    console.log("File error:", err.message);
  }
}

// --- Error 4: JSON.parse on bad input ---
// If the string is not valid JSON, JSON.parse throws a SyntaxError
try {
  JSON.parse("this is not json");
} catch (err) {
  console.log("JSON parse error:", err.message);
  // SyntaxError: Unexpected token 't', "this is not json" is not valid JSON
}

// --- Error 5: Port already in use ---
// If you start a server on port 3000 twice, you get:
// Error: listen EADDRINUSE: address already in use :::3000
//
// Fix: stop the other server first (Ctrl+C in its terminal),
//      or use a different port number.
console.log("\nPort-in-use error: if you see EADDRINUSE, another server is using that port.");
console.log("Fix: press Ctrl+C in the other terminal, or change the port number.");
