const express = require("express");
const app = express();

const me = {
  name: "Michal",
  favourite_language: "Italian",
  date: new Date().toDateString(),
};

app.get("/", function (req, res) {
  res.send("Weolcome"); // sends text/html by default
});

app.get("/hello", function (req, res) {
  res.send("Hello, world!"); // sends text/html by default
});

app.get("/me", function (req, res) {
  res.send(me); // sends text/html by default
});

app.use(function (req, res) {
  res.status(404).send("Not found");
  //
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
