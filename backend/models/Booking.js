// backend/models/Booking.js

const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  hotelId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hotel', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  checkInDate: { type: Date, required: true },
  checkOutDate: { type: Date, required: true },
  totalAmount: { type: Number, required: true },
  guestName: { type: String, required: true },
  guestMobile: { type: String, required: true },
  guestAge: { type: Number, required: true },
  cancelled: { type: Boolean, default: false },
});


module.exports = mongoose.model('Booking', bookingSchema);
