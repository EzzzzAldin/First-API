// Require Env
require("dotenv").config();
// Require Express
const express = require("express");
// Create Server App By Express
const app = express();
app.use(express.json());
// Require Mongoose
const mongoose = require("mongoose");

// Create DB Connection
async function dbConenction() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27018/e-commerce");
    console.log("Connected");
  } catch (error) {
    console.log(error);
  }
}

dbConenction();
// Create Port
const port = process.env.PORT || 3000;

// Models
const Product = require("./models/Product");
// Routes
app.post("/products", async (req, res) => {
  try {
    // Get Data
    const { name, price, stock } = req.body;

    if (!name || !price || !stock)
      return res.status(400).json({ msg: "Missed Data" });

    const product = await Product.create({
      name,
      price,
      stock,
    });

    res.status(201).json({
      msg: "Done Create New Product",
      data: product,
    });
  } catch (error) {}
});

// Run Server
app.listen(port, () => {
  console.log(`server Running At Port ${port}`);
});
