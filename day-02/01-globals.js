// 01-globals.js
// Run with: node 01-globals.js
// Topic: Node.js built-in global variables

// These variables exist automatically in every Node.js file.
// You do NOT need to import or declare them — Node provides them.

// __filename → the full path to THIS file (a string)
console.log("This file is:", __filename);

// __dirname → the full path to the FOLDER containing this file (a string)
console.log("This folder is:", __dirname);

// These are Node-specific — they do NOT exist in browser JavaScript.
