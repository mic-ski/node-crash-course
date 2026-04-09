// function delay(ms) {
//   return new Promise(function (resolve, reject) {
//     setTimeout(function () {
//       resolve("Done waiting " + ms + "ms"); // success — pass a value
//     }, ms);
//   });
// }

function delay(ms) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve();
    }, ms);
  });
}



 function delay(ms) {
    return new Promise(function (resolve, reject) {       
      // define what to do after ms milliseconds
      function done() {
        resolve("Done waiting " + ms + "ms"); // call Promise's resolve
      }
      setTimeout(done, ms); // pass done as a function reference
    });
  }


async function countdown() {
  console.log("3");
  await delay(1000);
  console.log("2");
  await delay(1000);
  console.log("1");
  await delay(1000);
  console.log("Go!");
}

countdown();
