// backend/models/Hotel.js

const mongoose = require('mongoose');
const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  type: {
    type: String,
    enum: ['resort', 'budget', 'luxury'],
    required: true
  },
  
  rooms: { type: Number, required: true },
bookedDates: [{
  from: Date,
  to: Date,
  count: Number // number of rooms booked in that range
}]

});

module.exports = mongoose.model('Hotel', hotelSchema);
