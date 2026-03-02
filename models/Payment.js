const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  application: { type: String, required: true },
  amount: { type: Number, required: true },
  transactionDate: { type: Date, required: true },
  status: { type: String, enum: ['Pending', 'Paid', 'Overdue'], default: 'Pending' },
  description: String,
  invoiceNumber: String,
  // Linking strategy
  linkedInvoices: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Invoice' }],
  linkedReceipts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Receipt' }],
  users: [String] // Or use ObjectIds if you have a User collection
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);