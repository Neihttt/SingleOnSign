const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  password: String,
  email: String,
  role: { type: String, default: "editor" },
  status: { type: String, default: "active" },
  lastLogin: Date,
  websites: [{ type: mongoose.Schema.Types.ObjectId, ref: "Website" }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("User", userSchema);
