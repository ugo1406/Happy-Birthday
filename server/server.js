const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Card = require("./models/Card");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Birthday Card API is running");
});

app.get("/cards/:cardId", async (req, res) => {
  try {
    const { cardId } = req.params;

    const card = await Card.findById(cardId);

    res.json(card);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Card not found",
    });
  }
});

app.post("/cards", async (req, res) => {
  try {
    const { name, age, message } = req.body;

    const card = await Card.create({
      name,
      age,
      message,
    });

    res.json({
      cardId: card._id,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to create card",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});