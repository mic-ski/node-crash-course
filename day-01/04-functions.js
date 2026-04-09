// 04-functions.js
// Run: node day-01/04-functions.js
// Topic: functions and arrow functions

// --- Style 1: function declaration ---
// "function" keyword, name, parameters in ()
function greet(name) {
  return "Hello, " + name + "!"; // return sends the value back to the caller
}

console.log(greet("Alice")); // → Hello, Alice!
console.log(greet("Bob"));   // → Hello, Bob!

// Without return, a function gives back undefined
function logHello() {
  console.log("hello"); // prints, but returns nothing
}
const result = logHello(); // result is undefined
console.log(result);       // undefined

// --- Style 2: arrow function ---
// const name = (params) => { body }
const add = (a, b) => {
  return a + b;
};

console.log(add(3, 5)); // → 8

// Short form — when the body is just one expression:
// skip {} and skip the word "return"
const square = (n) => n * n;
console.log(square(4)); // → 16

// Single parameter — parentheses around it are optional
const double = n => n * 2;
console.log(double(7)); // → 14

// --- Functions using objects and arrays ---

// Accepts an object, reads its properties
function describeStudent(student) {
  return `${student.name} scored ${student.score}`;
}

const alice = { name: "Alice", score: 92 };
console.log(describeStudent(alice)); // → Alice scored 92
