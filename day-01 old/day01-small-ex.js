const city = "Warszawa";
console.log(`I live in ${city}`);

const numbers = [1, 2, 3];
console.log(numbers);
console.log(numbers[0]);
console.log(numbers.length);

const book = {
  title: "Alice in Wonderland",
  author: "Lewis Carroll",
  year: 1865,
};
console.log(book.title);

function isEven1(n) {
  if (n % 2 === 0) {
    return true;
  } else {
    return false;
  }
}
//better:
function isEven2(n) {
  return n % 2 === 0;
}
//printing:

function isEven3(n) {
  console.log(n % 2 === 0)
}

console.log("isEven1:")
console.log(isEven1(4)); // true
console.log(isEven1(7)); // false
console.log("isEven2:")
console.log(isEven2(4)); // true
console.log(isEven2(7)); // false
console.log("isEven3:")
console.log(isEven3(4)); // true
console.log(isEven3(7)); // false

console.log("Test:")
console.log(2 + 2);