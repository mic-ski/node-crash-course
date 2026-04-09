const express = require("express");
const app = express();

const countries = [
  { id: 1, name: "France",  continent: "Europe"  },
  { id: 2, name: "Brazil",  continent: "Americas" },
  { id: 3, name: "Japan",   continent: "Asia"    },
  { id: 4, name: "Germany", continent: "Europe"  },
];

app.get("/countries", function (req, res) {
  const continent = req.query.continent;
  if (continent) {
    const filtered = countries.filter(c => c.continent === continent);
    return res.json(filtered);
  }
  res.json(countries);
});

app.get("/countries/:id/continent", function (req, res) {
  const id = Number(req.params.id);
  const country = countries.find(c => c.id === id);

  if (!country) {
    return res.status(404).json({ error: `No country with id ${id}` });
  }

  res.json({ name: country.name, continent: country.continent });
});

app.get("/countries/:id", function (req, res) {
  const id = Number(req.params.id);
  const country = countries.find(c => c.id === id);

  if (!country) {
    return res.status(404).json({ error: `No country with id ${id}` });
  }

  res.json(country);
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});