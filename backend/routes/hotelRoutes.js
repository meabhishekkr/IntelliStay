// backend/routes/hotelRoutes.js

const express = require('express');
const { createHotel, getHotels, getHotelById } = require('../controllers/hotelController');
const { getRecommendations } = require('../controllers/recommendController');
const protect = require('../middleware/authMiddleware');
const {getAvailableHotels, getAvailabilityStatus} = require('../controllers/hotelController');
const router = express.Router();

// Create a new hotel (Admin)
router.post('/', createHotel);

// Get all hotels (User)
router.get('/', getHotels);

router.get('/recommendations', protect, getRecommendations);

// Get hotel details by ID (User)
router.get('/:id', getHotelById);



router.post('/availability', getAvailabilityStatus);


module.exports = router;
