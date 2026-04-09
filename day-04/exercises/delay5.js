function delay(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

function countdown() {
  console.log("3");
  return delay(1000)
    .then(function () { console.log("2"); return delay(1000); })
    .then(function () { console.log("1"); return delay(1000); })
    .then(function () { console.log("Go!"); });
}

countdown();

// async function countdown() {
//   console.log("3");
//   await delay(1000);
//   console.log("2");
//   await delay(1000);
//   console.log("1");
//   await delay(1000);
//   console.log("Go!");
// }

// countdown();
