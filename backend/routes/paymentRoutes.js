// backend/routes/paymentRoutes.js

const express = require('express');
const { createOrder, verifyPayment } = require('../controllers/paymentController');
const router = express.Router();

router.get('/key', (req, res) => {
    res.status(200).json({ key: process.env.RAZORPAY_KEY_ID });
  });
  
router.post('/order', createOrder);
router.post('/verify', verifyPayment);

module.exports = router;
