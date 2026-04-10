// 02-runtime-errors.js
// Run in Node.js: node day-10/02-runtime-errors.js
//
// A runtime error happens WHILE the code is running — not before.
// The file starts fine, but crashes when it hits the bad line.
//
// Unlike syntax errors, the code actually starts executing.

// --- Example 1: TypeError ---
// Calling something that is not a function
const name = "Alice";
// name.toUppercase();  // <- crash! JavaScript is case-sensitive.
                        //    The correct method is .toUpperCase()
                        //    Error: TypeError: name.toUppercase is not a function

console.log(name.toUpperCase()); // "ALICE" — correct

// --- Example 2: ReferenceError ---
// Using a variable that was never declared
// console.log(age);  // <- crash! "age" was never defined
                      //    Error: ReferenceError: age is not defined

const age = 30;
console.log(age); // 30 — works fine because we declared it first

// --- Example 3: TypeError on undefined ---
// Trying to access a property on undefined
const users = [{ name: "Alice" }];
const user = users[5]; // index 5 does not exist — this gives: undefined (no crash yet)
// console.log(user.name); // <- crash NOW! Can't read property of undefined
                            //    Error: TypeError: Cannot read properties of undefined

// Safe way — check first:
if (user) {
  console.log(user.name);
} else {
  console.log("User at index 5 does not exist"); // this runs
}

// Summary:
// TypeError       — wrong type, wrong method name, accessing property of undefined
// ReferenceError  — variable not declared before use
// SyntaxError     — invalid JavaScript (caught before runtime)
