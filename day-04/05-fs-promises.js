// 05-fs-promises.js
// Reading and writing files with async/await
// fs.promises — the Promise-based version of the fs module
// Same operations as fs.readFile / fs.writeFile, but returns Promises

const fs = require("fs");
const path = require("path");

// fs.promises gives you the same functions but Promise-flavored
const fsp = fs.promises;

const filePath = path.join(__dirname, "async-data.txt");

// Wrap everything in an async function so we can use await
async function main() {
  // --- Write a file ---
  await fsp.writeFile(filePath, "Line 1\nLine 2\nLine 3\n");
  console.log("File written.");

  // --- Read it back ---
  const content = await fsp.readFile(filePath, "utf8");
  // content is a string — await unwraps the Promise value
  console.log("Content:", content);

  // --- Append to it ---
  await fsp.writeFile(filePath, "Line 4 (appended)\n", { flag: "a" });
  console.log("Line appended.");

  // --- Read again to confirm ---
  const updated = await fsp.readFile(filePath, "utf8");
  console.log("Updated content:", updated);
}

// Call the async function and handle any uncaught errors
main().catch(function (err) {
  console.log("Error in main:", err.message);
});

// Compare this to callback style (02-callbacks.js):
// - No nesting
// - Reads top-to-bottom like sync code
// - Errors handled in one place with try/catch or .catch()
