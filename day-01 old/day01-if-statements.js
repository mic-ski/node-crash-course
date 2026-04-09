const age = 20;

if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

const score = 82;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else {
  console.log("Grade: D or below");
}

console.log(5 === 5);   // true
console.log(5 === "5"); // false