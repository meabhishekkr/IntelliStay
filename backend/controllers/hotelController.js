// backend/controllers/hotelController.js

const Hotel = require('../models/Hotel');
const Booking = require('../models/Booking')

// Create new hotel
const createHotel = async (req, res) => {
  const { name, location, price, description, image, type, rooms } = req.body;
  if (!name || !location || !price || !description || !image || !type || !rooms) {
    return res.status(400).json({ message: 'Please fill in all required fields' });
  }
  console.log('Request received:', req.body); // Log the incoming request
  try {
    const newHotel = new Hotel({ name, location, price, description, image, type, rooms });
    await newHotel.save();
    res.status(201).json(newHotel);
  } catch (error) {
    res.status(500).json({ message: 'Error adding hotel' });
  }
};

// Get all hotels
const getHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find();
    res.status(200).json(hotels);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching hotels' });
  }
};

// Get a single hotel by ID
const getHotelById = async (req, res) => {
  const { id } = req.params;

  try {
    const hotel = await Hotel.findById(id);
    if (!hotel) return res.status(404).json({ message: 'Hotel not found' });

    res.status(200).json(hotel);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching hotel' });
  }
};


const getAvailabilityStatus = async (req, res) => {
  try {
    const { checkInDate, checkOutDate } = req.body;

    const allHotels = await Hotel.find();
    const results = [];

    for (let hotel of allHotels) {
      const bookings = await Booking.find({
        hotelId: hotel._id,
        $or: [
          {
            checkInDate: { $lte: checkOutDate },
            checkOutDate: { $gte: checkInDate }
          }
        ]
      });

      const isAvailable = bookings.length < hotel.rooms;

      results.push({
        hotel,
        isAvailable
      });
    }

    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error checking availability' });
  }
};

module.exports = { createHotel, getHotels, getHotelById, getAvailabilityStatus,};
