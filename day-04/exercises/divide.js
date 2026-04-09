function divide(a, b) {
  return new Promise(function (resolve, reject) {
    if (b !== 0) {
      // condition needs ()
      resolve(a / b);
    } else {
      // no ; before else
      reject(new Error("Cannot divide by zero"));
    }
  }); // Promise takes one argument, not (fn, ms)
}

console.log(divide(20, 10));

console.log(await divide(20, 5));

divide(20, 0)
  .then(function (result) {
    // result = whatever was passed to resolve()
    console.log("Result:", result); // → Done waiting 1000ms
  })
  .catch(function (err) {
    console.log("Error:", err.message);
  });

// with .then()
divide(20, 2).then((result) => console.log(result)); // 5

divide(20, 20).then(console.log);

async function main() {
  try {
    const result = await divide(20, 4);
    console.log(result);
  } catch (err) {
    console.log("Error:", err.message);
  }
}

main();