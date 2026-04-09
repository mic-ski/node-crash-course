// 02-arrays.js
// Run: node day-01/02-arrays.js
// Topic: arrays

// [] creates an array — an ordered list of values
const colors = ["red", "green", "blue"];

// Access by index — index starts at 0
console.log(colors[0]);       // "red"
console.log(colors[2]);       // "blue"
console.log(colors.length);   // 3

// Add to the end — push() modifies the array in place
colors.push("yellow");
console.log(colors);          // ["red", "green", "blue", "yellow"]

// Remove from the end — pop() returns the removed item
const last = colors.pop();
console.log(last);            // "yellow"
console.log(colors);          // ["red", "green", "blue"]

// Check if a value exists
console.log(colors.includes("green")); // true
console.log(colors.includes("pink"));  // false

// Arrays can hold any type — even mixed
const mixed = ["hello", 42, true, { name: "Alice" }];
console.log(mixed[3]);        // { name: 'Alice' }

// Loop over an array with for...of (like Python's for x in list)
for (const color of colors) {
  console.log(color);
}
// red
// green
// blue
