const fruits = ["apple", "banana", "orange"];

console.log(fruits);
console.log(fruits[0]);
console.log(fruits[1]);

fruits.push("grape");
console.log(fruits);

console.log(fruits.length);

for (let i = 0; i < fruits.length; i++) {
  console.log("Index:", i, "Value:", fruits[i]);
}

//more dev style:
for (const fruit of fruits) {
  console.log(fruit);
}