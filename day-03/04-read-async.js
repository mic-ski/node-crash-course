// 04-read-async.js
// Reading a file asynchronously (non-blocking) using a CALLBACK
// "Asynchronous" means: start the task, move on, and handle the result later
// This is the older Node style — Day 4 covers the modern async/await style

const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "sample.txt");

console.log("1 — Before readFile");

// fs.readFile(path, encoding, callback)
// callback = a function called when the file is ready
// Node passes two things into the callback:
//   err  — an Error object if something went wrong, or null if it worked
//   data — the file content as a string (because we said "utf8")
fs.readFile(filePath, "utf8", function (err, data) {
  if (err) {
    console.log("Error reading file:", err.message);
    return; // stop here if there was an error
  }
  console.log("3 — File content:");
  console.log(data);
});

console.log("2 — After readFile call (runs BEFORE the file is ready!)");

// Notice the order: 1, 2, 3
// That's the key difference between sync and async:
// Sync:  wait → continue
// Async: start → continue → handle result later (via callback)
