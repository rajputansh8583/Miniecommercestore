const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  cart: [
    {
      productId: String,
      quantity: Number
    }
  ]
});

module.exports = mongoose.model("User", UserSchema);
