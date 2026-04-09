// 01-variables.js
// Run: node day-01/01-variables.js
// Topic: variables, data types, strings

// --- const vs let ---

const name = "Alice";   // string — text in quotes
const age = 30;         // number — no quotes needed
const active = true;    // boolean — true or false (no quotes)

let score = 0;          // will change, so use let
score = score + 10;     // reassign
score += 5;             // shorthand for score = score + 5

console.log(name);      // Alice
console.log(age);       // 30
console.log(active);    // true
console.log(score);     // 15

// --- Strings ---

// Three quote styles — all create strings
const single = 'Hello';
const double = "World";
const backtick = `Hello`; // template literal

// Template literal — embed variables with ${}
const greeting = `Hello, my name is ${name} and I am ${age} years old.`;
console.log(greeting);
// → Hello, my name is Alice and I am 30 years old.

// Useful string methods
console.log("hello".toUpperCase());    // "HELLO"
console.log("  hi  ".trim());          // "hi"
console.log("hello".length);           // 5  (property, not a method — no ())
console.log("hello".includes("ell"));  // true
