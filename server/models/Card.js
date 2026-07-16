const mongoose = require("mongoose");

const cardSchema = new mongoose.Schema({
  name: String,
  age: String,
  message: String,
});

module.exports = mongoose.model("Card", cardSchema);