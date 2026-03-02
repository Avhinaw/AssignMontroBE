const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  paymentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment' },
  invoiceNumber: String,
  vendor: String,
  amount: Number,
  date: Date,
  status: { type: String, enum: ['Paid', 'Pending', 'Overdue'] }
});

module.exports = mongoose.model('Invoice', invoiceSchema);