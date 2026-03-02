const mongoose = require('mongoose');

const receiptSchema = new mongoose.Schema({
  receiptNumber: String,
  amount: Number,
  date: Date
});

// This line registers the model 'Receipt'
module.exports = mongoose.model('Receipt', receiptSchema);