// 05-control-flow.js
// Run: node day-01/05-control-flow.js
// Topic: if statements, loops

// --- If / else if / else ---

const score = 75;

if (score >= 90) {
  console.log("A");
} else if (score >= 70) {
  console.log("B");   // ← this runs because 75 >= 70
} else {
  console.log("C");
}

// === is strict equality — compares value AND type
console.log(1 === 1);   // true
console.log(1 === "1"); // false — different types

// --- C-style for loop (use when you need the index) ---
// for (start; condition; step)
for (let i = 0; i < 3; i++) {
  console.log(i); // 0, 1, 2
}

// --- for...of loop (like Python's "for x in list") ---
const fruits = ["apple", "banana", "cherry"];

for (const fruit of fruits) {
  console.log(fruit);
}
// apple
// banana
// cherry

// --- while loop ---
let count = 0;
while (count < 3) {
  console.log("count:", count);
  count++; // same as count = count + 1
}

// --- Putting it all together ---

const students = [
  { name: "Alice", score: 92 },
  { name: "Bob",   score: 67 },
  { name: "Carol", score: 81 },
];

// A function that returns a grade string
function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  return "F";
}

// Loop through the array of objects and call the function on each
for (const student of students) {
  const grade = getGrade(student.score);
  console.log(`${student.name}: ${student.score} → ${grade}`);
}
// Alice: 92 → A
// Bob: 67 → F
// Carol: 81 → B
