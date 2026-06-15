// todoModel.js
const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
  title: String,
  completed: Boolean,
  // Add more fields as needed
});

const todoModel = mongoose.model("Todo", todoSchema);

module.exports = { todoModel };