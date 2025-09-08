// backend/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const protect = require('../middleware/authMiddleware');
const Booking = require('../models/Booking')

const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });
  next();
};

// Get all non-admin users
router.get('/pending-users', protect, adminOnly, async (req, res) => {
  const users = await User.find({ role: 'user' });
  res.status(200).json(users);
});

// Promote user to admin
router.patch('/promote/:id', protect, adminOnly, async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, { role: 'admin' });
  res.status(200).json({ message: 'User promoted to admin' });
});

// Get all bookings (for admin)
router.get('/bookings', protect, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('userId', 'name email')
      .populate('hotelId', 'name location');

    res.status(200).json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ message: 'Failed to fetch bookings' });
  }
});


module.exports = router;
