// frontend/src/components/MyBookings.jsx

import { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/MyBookings.css'; // External Tailwind-based CSS

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/bookings/my', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBookings(res.data);
      } catch (err) {
        console.error('Failed to load bookings:', err);
      }
    };

    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;

    try {
      await axios.patch(`http://localhost:5000/api/bookings/${bookingId}/cancel`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBookings(bookings.map(b => b._id === bookingId ? { ...b, cancelled: true } : b));
      alert('Booking marked as cancelled');
    } catch (err) {
      console.error('Cancel error:', err);
      alert('Failed to cancel booking');
    }
  };

  return (
    <div className="my-bookings-container">
      <h2>My Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        bookings.map((booking) => {
          const checkIn = new Date(booking.checkInDate);
          const now = new Date();
          const isFuture = checkIn > now;
          const isCancelled = booking.cancelled;

          return (
            <div key={booking._id} className="booking-card">
              <h3>{booking.hotelId.name}</h3>
              <p><strong>Check-in:</strong> {checkIn.toLocaleDateString()}</p>
              <p><strong>Check-out:</strong> {new Date(booking.checkOutDate).toLocaleDateString()}</p>
              <p><strong>Amount:</strong> ₹{booking.totalAmount}</p>
              <p><strong>Guest:</strong> {booking.guestName}, {booking.guestAge} years old</p>
              <p><strong>Mobile:</strong> {booking.guestMobile}</p>

              {isCancelled ? (
                <p className="booking-cancelled">Cancelled</p>
              ) : (
                isFuture && (
                  <button
                    className="cancel-button"
                    onClick={() => handleCancel(booking._id)}
                  >
                    Cancel Booking
                  </button>
                )
              )}
            </div>
          );
        })
      )}
    </div>
  );
};

export default MyBookings;

