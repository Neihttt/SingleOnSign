const mongoose = require("mongoose");

const websiteSchema = new mongoose.Schema({
  name: String,
  url: String,
  apikey: String,
  status: { type: String, default: "active" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Website", websiteSchema);
