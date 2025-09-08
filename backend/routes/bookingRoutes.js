// backend/routes/bookingRoutes.js

const express = require('express');
const { createBooking, cancelBooking } = require('../controllers/bookingController');
const protect = require('../middleware/authMiddleware');
const Booking = require('../models/Booking');

const router = express.Router();

// Fetch bookings for logged-in user
router.get('/my', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id }).populate('hotelId');
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch bookings' });
  }
});

// Cancel a booking
router.patch('/:id/cancel', protect, cancelBooking);

// Create a booking
router.post('/', protect, createBooking);

module.exports = router;
