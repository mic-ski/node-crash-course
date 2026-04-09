const express = require("express");
const app = express();

const products = [
  { id: 1, name: "Notebook",   price: 8 },
  { id: 2, name: "Laptop",     price: 999 },
  { id: 3, name: "USB cable",  price: 12 },
  { id: 4, name: "Monitor",    price: 250 },
];

app.use(function (req, res, next) {
  console.log(req.method, req.path);
  next(); // IMPORTANT: call next() so Express continues to the matching route
});

app.get("/products", function (req, res) {
  res.json(products);
});

app.get("/products/cheap", function (req, res) {
  const cheap = products.filter(item => item.price < 50);
  // filter() returns a new array containing only items where the condition is true
  res.json(cheap);
});

app.use(function (req, res) {
  res.status(404).json({ error: "Not found" });
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});