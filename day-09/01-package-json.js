// 01-package-json.js
// Run in Node.js
// This file just reads and logs our own package.json to show what it contains.

const fs = require("fs");

// Read the package.json in the same folder as this file
const raw = fs.readFileSync(__dirname + "/package.json", "utf8");

// JSON.parse() turns the raw text string into a JavaScript object
const pkg = JSON.parse(raw);

console.log("Package name:", pkg.name);        // string
console.log("Version:", pkg.version);           // string
console.log("Description:", pkg.description);   // string
console.log("Dependencies:", pkg.dependencies); // object  { "express": "^4.18.2" }
console.log("Scripts:", pkg.scripts);           // object  { "start": "node index.js" }
