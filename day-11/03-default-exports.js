// 03-default-exports.js
// Run in Node.js: node day-11/03-default-exports.js
//
// This shows "default exports" — a second kind of export in ESM.
// CJS has an equivalent pattern too.
//
// This file uses CommonJS so it runs without extra setup.

// --- CJS: exporting a single thing ---
// If a module has only one main thing to export, you can do:
//   module.exports = myFunction;   (not an object, just the function itself)
//
// Then the importer does:
//   const greet = require("./greet");   ← they name it whatever they want

// --- ESM: default export ---
// export default function greet() { ... }
//
// Then the importer does:
//   import greet from "./greet.js";     ← no curly braces { }
//   import hello from "./greet.js";     ← can rename freely — no curly braces

// --- Summary: named vs default ---
console.log("Named exports  → use { } on import");
console.log('  export function add() {}         → import { add } from "./math.js"');
console.log("");
console.log("Default export → no { } on import");
console.log('  export default function greet()  → import greet from "./greet.js"');
console.log("");
console.log("A module can have BOTH named and one default export.");
console.log("Beginners tip: named exports are easier to track — prefer them.");
