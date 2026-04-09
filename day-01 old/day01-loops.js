for (let i = 0; i < 5; i++) {
  console.log("i is:", i);
}

const colors = ["red", "green", "blue"];

// Current (C-style):
for (let i = 0; i < colors.length; i++) {
  console.log(colors[i]);
}

// Python-like (for...of):
for (const color of colors) {
  console.log(color);
}

let count = 0;

while (count < 3) {
  console.log("count =", count);
  count++;
}
