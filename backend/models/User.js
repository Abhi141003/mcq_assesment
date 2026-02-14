const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  verified: { type: Boolean, default: false } // ✅ new field
});


module.exports = mongoose.model("User", userSchema);
