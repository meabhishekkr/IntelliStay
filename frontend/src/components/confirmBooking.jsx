// frontend/src/components/confirmBooking.jsx

import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/confirmBooking.css';





const ConfirmBooking = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [guestName, setGuestName] = useState('');
const [guestMobile, setGuestMobile] = useState('');
const [guestAge, setGuestAge] = useState('');

  const handlePayment = async () => {
    const token = localStorage.getItem('token');
    const { data: keyData } = await axios.get('http://localhost:5000/api/payment/key');
    const { data: order } = await axios.post('http://localhost:5000/api/payment/order', {
      amount: state.total
    });

    const options = {
      key: keyData.key,
      amount: order.amount,
      currency: 'INR',
      name: 'Hotel Booking',
      order_id: order.id,
      handler: async (response) => {
        await axios.post('http://localhost:5000/api/payment/verify', response);
        await axios.post('http://localhost:5000/api/bookings', {
          hotelId: state.hotel._id,
          checkInDate: state.checkIn,
          checkOutDate: state.checkOut,
          totalAmount: state.total,
          guestName,
          guestMobile,
          guestAge,
        }, {
          headers: { Authorization: `Bearer ${token}` },
        });

        navigate('/receipt', {
          state: {
            hotelId: state.hotel._id,
            hotelName: state.hotel.name,
            paymentId: response.razorpay_payment_id,
            guestName,
            guestMobile,
            guestAge
          }
        });
      }
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  return (
    <div className="confirm-container">
  <h2 className="confirm-title">Confirm Booking</h2>

  <p className="confirm-label"><strong>Hotel:</strong> {state.hotel.name}</p>
  <p className="confirm-label"><strong>Check-in:</strong> {state.checkIn}</p>
  <p className="confirm-label"><strong>Check-out:</strong> {state.checkOut}</p>
  <p className="confirm-label"><strong>Nights:</strong> {state.days}</p>
  <p className="confirm-total"><strong>Total:</strong> ₹{state.total}</p>

  <input
    type="text"
    placeholder="Guest Name"
    value={guestName}
    onChange={(e) => setGuestName(e.target.value)}
    required
    className="confirm-input"
  />

  <input
    type="tel"
    placeholder="Guest Mobile"
    value={guestMobile}
    onChange={(e) => setGuestMobile(e.target.value)}
    pattern="[0-9]{10}"
    maxLength={10}
    required
    className="confirm-input"
  />

  <input
    type="number"
    placeholder="Guest Age"
    value={guestAge}
    onChange={(e) => setGuestAge(e.target.value)}
    required
    className="confirm-input"
  />

  <button
    onClick={handlePayment}
    className="confirm-button"
  >
    Proceed to Payment
  </button>
</div>

  );
};

export default ConfirmBooking;
