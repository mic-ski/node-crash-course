// 03-objects.js
// Run: node day-01/03-objects.js
// Topic: objects (key-value pairs)

// {} creates an object
// key: value — the colon separates the key from its value (not assignment)
const person = {
  name: "Alice",
  age: 30,
  active: true,
};

// Access a value with dot notation
console.log(person.name);    // "Alice"
console.log(person.age);     // 30

// Or bracket notation (same result)
console.log(person["name"]); // "Alice"

// Add a new property
person.email = "alice@example.com";

// Update an existing property
person.age = 31;

console.log(person);
// { name: 'Alice', age: 31, active: true, email: 'alice@example.com' }

// Objects inside arrays — very common in Node.js APIs
const students = [
  { name: "Alice", score: 92 },
  { name: "Bob",   score: 67 },
  { name: "Carol", score: 81 },
];

// Access a property from an object inside an array
console.log(students[0].name);  // "Alice"
console.log(students[1].score); // 67

// Loop over an array of objects
for (const student of students) {
  console.log(`${student.name} scored ${student.score}`);
}
// Alice scored 92
// Bob scored 67
// Carol scored 81
