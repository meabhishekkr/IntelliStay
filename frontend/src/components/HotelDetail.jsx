// frontend/src/components/HotelDetail.jsx

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/HotelDetail.css'; // Import the CSS file for styling

const HotelDetail = () => {
  const { id } = useParams(); // Get hotel id from the URL
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [bookingDate, setBookingDate] = useState('');

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');


  useEffect(() => {
    axios.get(`http://localhost:5000/api/hotels/${id}`)
      .then((response) => setHotel(response.data))
      .catch((error) => console.error('Error fetching hotel details:', error));
  }, [id]);


  const handleBooking = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in to book the hotel');
      navigate('/login');
      return;
    }
  
    const days = (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);
    if (days <= 0) return alert('Check-out must be after check-in');
  
    navigate('/confirm', {
      state: {
        hotel,
        checkIn,
        checkOut,
        days,
        total: days * hotel.price
      }
    });
  };
  
  const today = new Date().toISOString().split("T")[0];
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 2); // Allow bookings for next 6 months
  const max = maxDate.toISOString().split("T")[0];
  


  return hotel ? (
    <div className="hotel-detail-container">
      <img src={hotel.image} alt={hotel.name} style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }} />
      <h1>{hotel.name}</h1>
      <p>{hotel.description}</p>
      <p>{hotel.location}</p>
      <p className="price">₹{hotel.price}</p>

      {/* Date picker for selecting booking date */}
      <input 
      type="date" 
      min={today}
      max={max} 
      value={checkIn} 
      onChange={e => {
        setCheckIn(e.target.value);
        setCheckOut('');
      }} />
      <input type="date" 
      min={checkIn || today} 
      max={max}   
      value={checkOut} 
      onChange={e => setCheckOut(e.target.value)}
      disabled={!checkIn} 
      />


      <button onClick={handleBooking}>Book Now</button>
    </div>
  ) : (
    <p>Loading...</p>
  );
};

export default HotelDetail;
