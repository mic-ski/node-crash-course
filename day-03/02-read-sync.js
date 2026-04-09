// 02-read-sync.js
// Reading a file synchronously (blocking)
// "Synchronous" means: wait here until the file is fully read, then continue

const fs = require("fs");     // Node built-in: file system
const path = require("path"); // Node built-in: path helpers

// Build an absolute path to sample.txt (next to this file)
const filePath = path.join(__dirname, "sample.txt");

// fs.readFileSync(path, encoding) → returns a string (blocks until done)
// "utf8" means: decode the bytes as text (otherwise you get a Buffer object)
const content = fs.readFileSync(filePath, "utf8");

console.log("File content:");
console.log(content);
console.log("Type of content:", typeof content); // → string

// You can also split the file into lines (same idea as Python's .splitlines())
'const lines = content.split("\n");
console.log("Lines:", lines);
console.log("First line:", lines[0]);'
