const express = require("express");
const app = express();

  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

    const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];


//1.
app.get("/greetings/:name", (req, res) => {
  res.send(`It's a beautiful day outside, ${req.params.name}!`);
})

//2.
app.get('/roll/:number', (req, res) => {
  const number = Number(req.params.number);
  let msg; 

  if (isNaN(number)) {
    msg = "You must specify a number.";
  } else {
    const roll = Math.floor(Math.random() * (number + 1));
    msg = `You rolled a ${roll}.`;
  }

  res.send(msg);
});

//3.
app.get('/collectible/:index', (req, res) => {
  const index = Number(req.params.index);
  const item = collectibles[index];

  if (!item) {
    return res.send("Sorry this item is not found.");
  }

  res.send(`You selected the ${item.name}, which costs $${item.price}.`);
});

//4.
app.get('/shoes/:type', (req, res) => {
  let filteredShoes = shoes;

  const minPrice = Number(req.query.minPrice);
  const maxPrice = Number(req.query.maxPrice);
  const type = req.params.type;

  if (!isNaN(minPrice)) {
    filteredShoes = filteredShoes.filter(shoe => shoe.price >= minPrice);
  }

  if (!isNaN(maxPrice)) {
    filteredShoes = filteredShoes.filter(shoe => shoe.price <= maxPrice);
  }

  if (type) {
    filteredShoes = filteredShoes.filter(shoe => shoe.type === type);
  }
  res.send(filteredShoes);
});

// Listen
app.listen(3000, ()=> console.log("The server is running on port 3000"))