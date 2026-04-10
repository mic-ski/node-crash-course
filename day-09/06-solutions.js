// 06-solutions.js — Day 9 exercise solutions
// Run in Node.js: node day-09/06-solutions.js

const fs = require("fs");
const path = require("path");
const express = require("express");

// --- Solution 1 ---
const pkg = require("./package.json"); // loads as a plain JS object
console.log("--- Exercise 1 ---");
console.log("Name:", pkg.name);           // string
console.log("Version:", pkg.version);     // string
console.log("Description:", pkg.description); // string

// --- Solution 2 ---
console.log("\n--- Exercise 2 ---");
const nmPath = path.join(__dirname, "node_modules");
const packages = fs.readdirSync(nmPath).filter(n => !n.startsWith("."));
console.log("Packages in node_modules:", packages.length);

// --- Solution 3 ---
// Done in package.json — add this under "scripts":
//   "greet": "node -e \"console.log('Hello from npm!')\""
// Then run: npm run greet
console.log('\n--- Exercise 3 ---');
console.log('Add "greet": "node -e \\"console.log(\'Hello from npm!\')\\""');
console.log('to the scripts section of package.json, then run: npm run greet');

// --- Solution 4 ---
console.log("\n--- Exercise 4 ---");
const app = express();

app.get("/info", function (req, res) {
  // Read name and version from package.json (already loaded above)
  res.json({
    name: pkg.name,       // string from package.json
    version: pkg.version, // string from package.json
  });
});

app.listen(3000, function () {
  console.log("Server on http://localhost:3000/info");
});
