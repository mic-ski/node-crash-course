// 04-scripts.js
// Run in Node.js directly:  node day-09/04-scripts.js
// OR via npm script:        npm start  (from inside day-09/)
//
// npm scripts are shortcuts defined in package.json under "scripts".
// Instead of typing: node 04-scripts.js
// You can type:      npm start
// (as long as "start": "node 04-scripts.js" is in package.json)

const express = require("express");
const app = express();

const PORT = 3000;

app.get("/", function (req, res) {
  res.json({
    message: "Started via npm start!",
    // process.env is an object of environment variables (Node built-in)
    // process.argv[1] is the file path that was run
    startedWith: process.argv[1],
  });
});

app.listen(PORT, function () {
  console.log("Server on http://localhost:" + PORT);
  console.log('Try running this with: npm start  (from day-09/)');
  console.log('Or:                    npm run read-pkg');
});
