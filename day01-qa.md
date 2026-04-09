# Day 01 — Top Lessons from Q&A

## 1. Template literals vs string concatenation
- Use backticks `` ` `` with `${}` for variables — cleaner than joining with `+`
```js
const message = `${firstName} is ${age} years old.`;  // template literal
const message = firstName + " is " + age + " years old.";  // concatenation
```

## 2. `console` is an object, `.log` is a method
- The dot `.` means "go inside this object and grab something"
- Not a standalone function — a tool inside a toolbox
```js
console        // the object (toolbox)
console.log    // a method inside it (tool)
console.log()  // calling that method
```

## 3. Two styles of `for` loop
- C-style — use when you need the index
- `for...of` — use when you just need each item (like Python's `for x in list`)
```js
// C-style
for (let i = 0; i < colors.length; i++) {
  console.log(i, colors[i]);
}

// for...of (cleaner, Python-like)
for (const color of colors) {
  console.log(color);
}
```

## 4. Common bugs to avoid
| Bug | Wrong | Correct |
|-----|-------|---------|
| Template literal quotes | `'I live in ${city}'` | `` `I live in ${city}` `` |
| Comparison vs assignment | `n % 2 = 0` | `n % 2 === 0` |
| Returning a string instead of boolean | `return("true")` | `return true` |
| Missing function keyword | `const isEven(n) {` | `function isEven(n) {` |

## 5. Returning vs printing
- `return` gives the value back so it can be reused
- `console.log()` prints but the function returns `undefined`
```js
// Most concise — returns boolean directly
function isEven(n) {
  return n % 2 === 0;  // the comparison already produces true or false
}

// Print only version
function isEven(n) {
  console.log(n % 2 === 0);
}
```

## 6. Semicolons
- Optional in JavaScript — JS inserts them automatically (ASI)
- Most devs add them for consistency
- Real projects use a linter to enforce one style across the team

## 7. `console.log()` accepts anything
- Strings, numbers, booleans, expressions, arrays, objects — same as Python's `print()`
```js
console.log("hello");        // string
console.log(42);             // number
console.log(true);           // boolean
console.log(2 + 2);          // expression
console.log(n % 2 === 0);    // boolean expression
console.log([1, 2, 3]);      // array
console.log({ name: "Sam" }); // object
```
