// backend/controllers/bookingController.js

const Booking = require('../models/Booking');
const Hotel = require('../models/Hotel');

// Utility function to get date strings between two dates
const getDateRangeStrings = (start, end) => {
  const dates = [];
  let current = new Date(start);
  end = new Date(end);
  while (current <= end) {
    dates.push(new Date(current).toISOString().slice(0, 10));
    current.setDate(current.getDate() + 1);
  }
  return dates;
};

const createBooking = async (req, res) => {
  const {
    hotelId,
    checkInDate,
    checkOutDate,
    totalAmount,
    guestName,
    guestMobile,
    guestAge,
  } = req.body;

  const userId = req.user.id;

  try {
    const hotel = await Hotel.findById(hotelId);
    if (!hotel) return res.status(404).json({ message: 'Hotel not found' });

    const requestedDates = getDateRangeStrings(checkInDate, checkOutDate);

    // Check availability
    for (const dateStr of requestedDates) {
      const bookingsOnDate = await Booking.countDocuments({
        hotelId,
        cancelled: { $ne: true },
        checkInDate: { $lte: new Date(dateStr) },
        checkOutDate: { $gte: new Date(dateStr) }
      });

      if (bookingsOnDate >= hotel.rooms) {
        return res.status(400).json({ message: `No rooms available on ${dateStr}` });
      }
    }

    // Create booking
    const newBooking = new Booking({
      hotelId,
      userId,
      checkInDate,
      checkOutDate,
      totalAmount,
      guestName,
      guestMobile,
      guestAge,
    });

    await newBooking.save();

    // Add dates to hotel's bookedDates
    const bookedDatesToAdd = requestedDates.map(dateStr => new Date(dateStr));
    await Hotel.findByIdAndUpdate(hotelId, {
      $addToSet: {
        bookedDates: { $each: bookedDatesToAdd }
      }
    });

    res.status(201).json(newBooking);
  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({ message: 'Error creating booking' });
  }
};

// Cancel a booking and free up bookedDates
const cancelBooking = async (req, res) => {
  const bookingId = req.params.id;

  try {
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.cancelled) return res.status(400).json({ message: 'Booking already cancelled' });

    booking.cancelled = true;
    await booking.save();

    // Remove bookedDates from hotel
    const datesToRemove = getDateRangeStrings(booking.checkInDate, booking.checkOutDate).map(dateStr => new Date(dateStr));

    await Hotel.findByIdAndUpdate(booking.hotelId, {
      $pull: {
        bookedDates: { $in: datesToRemove }
      }
    });

    res.status(200).json({ message: 'Booking cancelled and dates freed' });
  } catch (error) {
    console.error('Cancel error:', error);
    res.status(500).json({ message: 'Error cancelling booking' });
  }
};

module.exports = {
  createBooking,
  cancelBooking
};
