// 03-node-modules.js
// Run in Node.js: node day-09/03-node-modules.js
//
// This shows what lives inside node_modules/ — a quick exploration.
// You NEVER edit files inside node_modules/ yourself.
// You NEVER commit node_modules/ to git — it is regenerated with: npm install

const fs = require("fs");
const path = require("path");

// List all top-level folders inside node_modules
// (these are your installed packages + their sub-dependencies)
const nodeModulesPath = path.join(__dirname, "node_modules");

const packages = fs.readdirSync(nodeModulesPath).filter(function (name) {
  // Skip hidden folders like .package-lock.json
  return !name.startsWith(".");
});

console.log("Packages in node_modules/ (" + packages.length + " total):");
console.log(packages.join(", "));

// Even though we only installed "express", many more packages appear —
// those are express's own dependencies (dependencies of dependencies).
// npm handles all of this for you automatically.

console.log("\nWe asked for 1 package (express).");
console.log("npm installed", packages.length, "packages total.");
console.log("That's because packages can depend on other packages.");
