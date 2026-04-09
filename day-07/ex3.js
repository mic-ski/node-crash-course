const express = require("express");
const app = express();

app.get("/calc", function (req, res) {
  const a = Number(req.query.a);
  const b = Number(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res
      .status(400)
      .json({ error: "You must provide two numbers: /calc?a=2&b=3" });
  }

  res.json({
    a,
    b,
    sum: a + b,
    prod: a * b,
  });
});

app.listen(3000, function () {
  console.log("Try: http://localhost:3000/calc?a=2&b=3");
});
