const express = require('express');
const router = express.Router();
const { getAllPayments, createPayment, getPaymentDetails } = require('../controller/paymentController');
const Payment = require('../models/Payment');
const { Parser } = require('json2csv');

router.get('/', getAllPayments);
router.post('/', createPayment);
router.get('/:id/details', getPaymentDetails);
router.get('/export-csv', async (req, res) => {
  try {
    const payments = await Payment.find().lean(); // Use .lean() for plain JS objects
    
    if (payments.length === 0) {
      return res.status(404).json({ message: "No data found to export" });
    }

    const fields = ['application', 'amount', 'transactionDate', 'status', 'description', 'invoiceNumber'];
    const json2csvParser = new Parser({ fields });
    const csv = json2csvParser.parse(payments);

    res.header('Content-Type', 'text/csv');
    res.attachment('payments.csv');
    res.send(csv);
  } catch (err) {
    console.error("CSV Export Error:", err); // CHECK YOUR TERMINAL
    res.status(500).json({ error: err.message }); // Send error to client
  }
});
module.exports = router;