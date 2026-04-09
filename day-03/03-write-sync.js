// 03-write-sync.js
// Writing a file synchronously (blocking)
// If the file does not exist, Node creates it.
// If it already exists, Node OVERWRITES it completely.

const fs = require("fs");
const path = require("path");

const outputPath = path.join(__dirname, "output.txt");

// fs.writeFileSync(path, content) — writes a string to a file, blocks until done
fs.writeFileSync(outputPath, "Hello from Node.js!\nThis was written by 03-write-sync.js\n");

console.log("File written to:", outputPath);

// Append to a file instead of overwriting — use the flag "a" (append)
fs.writeFileSync(outputPath, "Appended line.\n", { flag: "a" });

console.log("Line appended.");

// Read it back to confirm
const result = fs.readFileSync(outputPath, "utf8");
console.log("File now contains:");
console.log(result);
