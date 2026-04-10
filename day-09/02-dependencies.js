// 02-dependencies.js
// Run in Node.js: node day-09/02-dependencies.js
//
// This shows what a dependency actually is — a package someone else wrote
// that you can use in your own project.
//
// After running: npm install express
// Express is downloaded into node_modules/ and listed in package.json.

const express = require("express"); // Node loads this from node_modules/express/

const app = express();

// We can check what version of express we are using
// package.json lists it under "dependencies"
const pkg = require("./package.json"); // load our own package.json
console.log("Express version in package.json:", pkg.dependencies.express);
// Output: something like "^5.2.1"
// The ^ means "this version OR any newer minor/patch version"

app.get("/", function (req, res) {
  res.send("Dependency loaded successfully!");
});

app.listen(3000, function () {
  console.log("Server running on http://localhost:3000");
});
