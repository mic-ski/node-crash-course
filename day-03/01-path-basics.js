// 01-path-basics.js
// Node.js built-in module: path
// Helps you build and inspect file paths safely across Windows/Mac/Linux

const path = require("path"); // load Node's built-in path module

// path.join() — builds a file path from parts
// Use this instead of manually writing "folder/subfolder/file.txt"
const filePath = path.join("data", "notes", "hello.txt");
console.log("Joined path:", filePath);
// On Windows → data\notes\hello.txt
// On Mac/Linux → data/notes/hello.txt

// path.basename() — get just the filename from a full path
const full = "/users/michal/projects/notes.txt";
console.log("Basename:", path.basename(full));      // → notes.txt
console.log("No extension:", path.basename(full, ".txt")); // → notes

// path.extname() — get the file extension
console.log("Extension:", path.extname(full));       // → .txt

// path.dirname() — get the folder part of a path
console.log("Directory:", path.dirname(full));       // → /users/michal/projects

// __dirname is the absolute path of the folder containing THIS file
console.log("This file lives in:", __dirname);

// path.join with __dirname — safe absolute path to a file next to this script
const safePath = path.join(__dirname, "sample.txt");
console.log("Absolute path to sample.txt:", safePath);
