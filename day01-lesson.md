# Day 1 — JavaScript Essentials for Node

**Day goal:** Learn the core JavaScript building blocks you will use every day in Node.js — variables, data types, arrays, objects, functions, and loops.

**How it fits the bigger picture:**  
Everything in Node.js is written in JavaScript. Before touching servers, files, or databases, you need fluency in the language itself. Day 1 is that foundation. Every later day assumes you know this material.

---

## 1. Variables — `let` and `const`

JavaScript has two modern ways to declare variables.

| Keyword | Reassignable? | Use when |
|---|---|---|
| `const` | No | The value won't change (prefer this by default) |
| `let` | Yes | The value will change (counters, accumulators) |

**Run:** `node day-01/01-variables.js`

```js
// 01-variables.js

const name = "Alice";   // string — text in quotes
const age = 30;         // number — no quotes
const active = true;    // boolean — true or false (no quotes)

let score = 0;          // will change, so use let
score = score + 10;     // reassign
score += 5;             // shorthand for score = score + 5

console.log(name);      // Alice
console.log(age);       // 30
console.log(active);    // true
console.log(score);     // 15
```

**Syntax notes:**
- `=` assigns a value (not equality — that's `===`)
- `;` ends a statement (optional, but common — JS adds them automatically if missing)
- `//` is a single-line comment

> **Python analogy:** `const` is like a name bound to a value you never reassign. `let` is a normal variable.

---

## 2. Strings

Strings are text. JavaScript has three quote styles — backtick strings are the most useful.

**Run:** `node day-01/01-variables.js` (same file)

```js
const single = 'Hello';
const double = "World";

// Template literal — backticks let you embed variables with ${}
const greeting = `Hello, my name is ${name} and I am ${age} years old.`;
console.log(greeting);
// → Hello, my name is Alice and I am 30 years old.

// Useful string methods
console.log("hello".toUpperCase());   // "HELLO"
console.log("  hi  ".trim());         // "hi"
console.log("hello".length);          // 5  (length is a property, not a method)
console.log("hello".includes("ell")); // true
```

**Syntax note:** `${}` inside backticks evaluates any expression — a variable, a calculation, a function call.

---

## 3. Arrays

An array is an **ordered list** of values. Think of Python's list.

**Run:** `node day-01/02-arrays.js`

```js
// 02-arrays.js

// [] creates an array — values separated by commas
const colors = ["red", "green", "blue"];

// Access by index (starts at 0)
console.log(colors[0]);       // "red"
console.log(colors[2]);       // "blue"
console.log(colors.length);   // 3

// Add to end
colors.push("yellow");
console.log(colors);          // ["red", "green", "blue", "yellow"]

// Remove from end — returns the removed item
const last = colors.pop();
console.log(last);            // "yellow"

// Check if something is in the array
console.log(colors.includes("green")); // true
```

**Syntax notes:**
- `[]` — square brackets create an array or access an element by index
- `.push()` / `.pop()` — methods on the array object

> **Python analogy:** JavaScript arrays ≈ Python lists. `push` = `append`, `pop` = `pop`.

---

## 4. Objects

An object stores **key-value pairs** — like a Python dictionary.

**Run:** `node day-01/03-objects.js`

```js
// 03-objects.js

// {} creates an object — key: value pairs, separated by commas
const person = {
  name: "Alice",
  age: 30,
  active: true,
};

// Access a value with dot notation
console.log(person.name);   // "Alice"
console.log(person.age);    // 30

// Or bracket notation (useful when the key is dynamic)
console.log(person["name"]); // "Alice"

// Add or update a property
person.email = "alice@example.com";
person.age = 31;

console.log(person);
// { name: 'Alice', age: 31, active: true, email: 'alice@example.com' }
```

**Syntax notes:**
- `{}` — curly braces create an object
- `:` — separates a key from its value (not assignment — that's `=`)
- Object keys are always strings (you don't need to quote them unless they contain spaces)

> **Python analogy:** `{ name: "Alice" }` ≈ `{ "name": "Alice" }` in Python.

---

## 5. Functions

A function is a reusable block of code. Two common styles:

**Run:** `node day-01/04-functions.js`

```js
// 04-functions.js

// Style 1 — function declaration
// "function" keyword, name, parameters in ()
function greet(name) {
  return "Hello, " + name + "!"; // return sends the value back to the caller
}

console.log(greet("Alice")); // → Hello, Alice!
console.log(greet("Bob"));   // → Hello, Bob!

// Style 2 — arrow function (modern, common in Node.js)
// const name = (params) => { body }
const add = (a, b) => {
  return a + b;
};

console.log(add(3, 5)); // → 8

// Short form — when the body is just one expression, skip {} and return
const square = (n) => n * n;
console.log(square(4)); // → 16
```

**Syntax notes:**
- `function name(params) { }` — traditional function
- `(params) => { }` — arrow function (same behavior for now, cleaner syntax)
- `return` — stops the function and sends a value back. Without `return`, the function returns `undefined`.
- `()` — parentheses hold the parameter list (even if empty: `() => {}`)

> **Python analogy:** `def greet(name): return "Hello, " + name` ≈ `function greet(name) { return "Hello, " + name; }`

---

## 6. If Statements

**Run:** `node day-01/05-control-flow.js`

```js
// 05-control-flow.js (partial)

const score = 75;

if (score >= 90) {
  console.log("A");
} else if (score >= 70) {
  console.log("B");   // ← this runs
} else {
  console.log("C");
}
```

**Syntax notes:**
- `===` — strict equality (compares value AND type). Use this, not `==`.
- `!==` — strict not-equal
- `>=`, `<=`, `>`, `<` — comparison operators (same as Python)
- `&&` — and | `||` — or | `!` — not

---

## 7. Loops

**Run:** `node day-01/05-control-flow.js`

```js
// C-style for loop — use when you need the index
for (let i = 0; i < 3; i++) {
  console.log(i); // 0, 1, 2
}

// for...of — use when you just need each item (like Python's for x in list)
const fruits = ["apple", "banana", "cherry"];

for (const fruit of fruits) {
  console.log(fruit); // apple, banana, cherry
}

// while loop
let count = 0;
while (count < 3) {
  console.log("count:", count);
  count++; // count = count + 1
}
```

**Syntax breakdown — C-style `for` loop:**
```
for (let i = 0; i < 3; i++)
      ↑          ↑       ↑
  start      condition  step
```
- `let i = 0` — start with `i` at 0
- `i < 3` — keep going while this is true
- `i++` — add 1 to `i` after each loop

> **Python analogy:** `for fruit in fruits:` ≈ `for (const fruit of fruits)`

---

## 8. Putting It Together

**Run:** `node day-01/05-control-flow.js`

```js
// A small function that uses arrays, objects, loops, and if statements

const students = [
  { name: "Alice", score: 92 },
  { name: "Bob",   score: 67 },
  { name: "Carol", score: 81 },
];

function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  return "F";
}

for (const student of students) {
  const grade = getGrade(student.score);
  console.log(`${student.name}: ${student.score} → ${grade}`);
}
// Alice: 92 → A
// Bob: 67 → F
// Carol: 81 → B
```

---

## 9. Syntax Notes Summary

| Syntax | What it means |
|---|---|
| `const` / `let` | Declare a variable |
| `"..."` / `'...'` | String |
| `` `...${expr}...` `` | Template literal — embed expressions |
| `[1, 2, 3]` | Array (ordered list) |
| `arr[0]` | Access element by index |
| `arr.push(x)` | Add to end of array |
| `{ key: value }` | Object (key-value pairs) |
| `obj.key` | Access object property |
| `function name(p) {}` | Function declaration |
| `(p) => {}` | Arrow function |
| `return` | Send a value back from a function |
| `===` | Strict equality |
| `for (let i = 0; ...)` | C-style loop (with index) |
| `for (const x of arr)` | Loop over items (no index needed) |
| `//` | Comment |

---

## 10. Exercises

Try these yourself before looking at the solutions.

**Exercise 1**  
Create variables for your name, age, and whether you like coding (`true`/`false`). Log a sentence using a template literal:  
`"My name is Alice, I am 30 years old, and I like coding: true"`

**Exercise 2**  
Create an array of 5 numbers. Write a loop that prints each number and whether it is even or odd.  
Hint: `n % 2 === 0` is `true` if `n` is even.

**Exercise 3**  
Create an object representing a book with properties: `title`, `author`, `year`, `available` (boolean).  
Log each property on its own line in the format: `"title: The Hobbit"`.

**Exercise 4**  
Write a function `isEven(n)` that returns `true` if `n` is even and `false` if odd. Test it with a few numbers.

**Exercise 5**  
Create an array of objects, where each object has a `name` and `price` (number). Loop through the array and print each item, marking items over 100 as `"expensive"` and others as `"affordable"`.

---

## 11. Solutions

### Exercise 1

```js
// ex1.js
const myName = "Alice";
const myAge = 30;
const likesCoding = true;

console.log(`My name is ${myName}, I am ${myAge} years old, and I like coding: ${likesCoding}`);
```

### Exercise 2

```js
// ex2.js
const numbers = [3, 8, 15, 22, 7];

for (const n of numbers) {
  if (n % 2 === 0) {
    console.log(`${n} is even`);
  } else {
    console.log(`${n} is odd`);
  }
}
```

### Exercise 3

```js
// ex3.js
const book = {
  title: "The Hobbit",
  author: "J.R.R. Tolkien",
  year: 1937,
  available: true,
};

console.log(`title: ${book.title}`);
console.log(`author: ${book.author}`);
console.log(`year: ${book.year}`);
console.log(`available: ${book.available}`);
```

### Exercise 4

```js
// ex4.js
function isEven(n) {
  return n % 2 === 0; // the comparison itself produces true or false
}

console.log(isEven(4));  // true
console.log(isEven(7));  // false
console.log(isEven(0));  // true
```

### Exercise 5

```js
// ex5.js
const items = [
  { name: "Book", price: 15 },
  { name: "Laptop", price: 1200 },
  { name: "Pen", price: 2 },
  { name: "Headphones", price: 150 },
];

for (const item of items) {
  const label = item.price > 100 ? "expensive" : "affordable";
  console.log(`${item.name} ($${item.price}) — ${label}`);
}
```

**New syntax:** `condition ? valueIfTrue : valueIfFalse` — the **ternary operator**. A compact one-line if/else.

---

## 12. Recap

| Concept | Summary |
|---|---|
| `const` | Variable that won't be reassigned |
| `let` | Variable that will be reassigned |
| String | Text in quotes; use backticks for template literals |
| Number | Any numeric value — integer or decimal |
| Boolean | `true` or `false` |
| Array `[]` | Ordered list; access by index starting at 0 |
| Object `{}` | Key-value pairs; access with `.key` or `["key"]` |
| Function | Reusable block; `return` sends the value back |
| Arrow function | `(params) => expression` — shorter syntax |
| `if / else if / else` | Conditional branching |
| `for` / `for...of` / `while` | Loops |
| `===` | Strict equality — always prefer over `==` |

**Next up — Day 2:** Node.js fundamentals — what Node is, how it differs from the browser, and how to split code across files using `require()` and `module.exports`.

---

## 13. Q&A

**Q: What is the difference between template literals and string concatenation?**  
Use backticks with `${}` for variables — cleaner than joining with `+`:
```js
const message = `${firstName} is ${age} years old.`;  // template literal
const message = firstName + " is " + age + " years old.";  // concatenation
```
Both work. Template literals are preferred.

---

**Q: What exactly is `console`? Is `.log` a function?**  
`console` is an object (a toolbox). `.log` is a method inside it (a tool). The dot `.` means "go inside this object and get something":
```js
console        // the object
console.log    // the method (it's a function stored inside the object)
console.log()  // calling that method
```

---

**Q: What is the difference between the C-style `for` loop and `for...of`?**  
- C-style — use when you need the index number
- `for...of` — use when you just need each item (like Python's `for x in list`)
```js
// C-style — gives you i
for (let i = 0; i < colors.length; i++) {
  console.log(i, colors[i]);
}

// for...of — cleaner, Python-like
for (const color of colors) {
  console.log(color);
}
```

---

**Q: Are semicolons required?**  
No — JavaScript inserts them automatically (called ASI). Most developers add them for consistency. In real projects, a linter enforces one style for the whole team.

---

**Q: What is the difference between `return` and `console.log()` inside a function?**  
- `return` — gives the value back to whoever called the function, so it can be reused
- `console.log()` — prints to the terminal but the function returns `undefined`
```js
function isEven(n) {
  return n % 2 === 0;  // returns true or false — reusable
}

const result = isEven(4); // result is true
console.log(result);      // now print it
```

---

**Q: Can `console.log()` print anything?**  
Yes — strings, numbers, booleans, expressions, arrays, objects — same as Python's `print()`:
```js
console.log("hello");         // string
console.log(42);              // number
console.log(true);            // boolean
console.log(2 + 2);           // expression → 4
console.log([1, 2, 3]);       // array
console.log({ name: "Sam" }); // object
```
