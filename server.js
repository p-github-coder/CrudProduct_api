const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Lets Express read JSON sent in the request body
app.use(express.json());

// In-memory storage: this resets every time the server restarts
const products = [];
let nextId = 1;

// Returns the product with the ID in the URL, or undefined
function findProduct(id) {
  return products.find((product) => product.id === Number(id));
}

// Returns an error message if the data is bad, otherwise null
function validate(name, price) {
  if (typeof name !== "string" || name.trim() === "") {
    return "name is required and must be text";
  }
  if (typeof price !== "number" || price < 0) {
    return "price is required and must be a number (0 or more)";
  }
  return null;
}

// Home page
app.get("/", (req, res) => {
  res.send("Product API is running. Visit /products");
});

// Create a product
app.post("/products", (req, res) => {
  const { name, price } = req.body || {};
  const error = validate(name, price);
  if (error) return res.status(400).json({ message: error });

  const product = { id: nextId++, name: name.trim(), price };
  products.push(product);
  res.status(201).json(product);
});

// Get all products
app.get("/products", (req, res) => {
  res.json(products);
});

// Get a product by ID
app.get("/products/:id", (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// Update a product (send name, price, or both)
app.put("/products/:id", (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });

  const { name = product.name, price = product.price } = req.body || {};
  const error = validate(name, price);
  if (error) return res.status(400).json({ message: error });

  product.name = name.trim();
  product.price = price;
  res.json(product);
});

// Delete a product
app.delete("/products/:id", (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });

  products.splice(products.indexOf(product), 1);
  res.json({ message: "Product deleted", product });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
