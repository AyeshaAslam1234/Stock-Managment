const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  quantity: {
    type: Number,
    required: true,
    min: [0, "Quantity cannot be negative"]
  }
});

module.exports = mongoose.model("Product", productSchema);
