const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/images', express.static(path.join(__dirname, 'images')));

let selectedProduct = null;

const products = [
  {
    id: 1,
    name: "Christmas Tree",
    image: "http://localhost:3000/images/christmas%20tree.jpg",
    price: 149,
    description: "Beautiful 7-foot artificial Christmas tree with LED lights"
  },
  {
    id: 2,
    name: "Ornament Set",
    image: "http://localhost:3000/images/Ornament%20Set.jpg",
    price: 39,
    description: "Set of 24 hand-painted glass ornaments"
  },
  {
    id: 3,
    name: "Gingerbread House Kit",
    image: "http://localhost:3000/images/gingerbread%20house%20kit.jpg",
    price: 24,
    description: "Complete kit to build your own gingerbread house"
  },
  {
    id: 4,
    name: "Christmas Wreath",
    image: "http://localhost:3000/images/christmas%20wreath.jpg",
    price: 45,
    description: "Festive evergreen wreath with red bow"
  }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.post('/api/select-product', (req, res) => {
  selectedProduct = req.body;
  res.json({ message: "Product selected" });
});

app.get('/api/selected-product', (req, res) => {
  res.json(selectedProduct);
});

app.post('/api/submit-order', (req, res) => {
  res.json({ message: "Your item will be delivered soon." });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
