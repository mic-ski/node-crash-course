// esm/math.js
// ES Module — the modern JavaScript module system
// Requires "type": "module" in the nearest package.json (already set in esm/)
//
// This file EXPORTS things using the export keyword

export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export const PI = 3.14159;

// Each thing marked with "export" is individually available to importers.
// This is called a "named export".
//
// Compare with CJS:
//   CJS:  module.exports = { add, subtract, PI }   ← one object at the end
//   ESM:  export function add() {}                  ← each item exported inline
