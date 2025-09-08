// frontend/src/components/AdminPanel.jsx

import { useEffect, useState } from 'react';
import axios from 'axios';
import UserApproval from './UserApproval';
import '../styles/AdminPanel.css'; // ✅ Adjusted path

const AdminPanel = () => {
  const [hotelData, setHotelData] = useState({
    name: '',
    location: '',
    price: '',
    description: '',
    image: '',
    type: '',
    rooms: '',
    amenities: '',
    rating: '',
  });

  const [bookings, setBookings] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setHotelData({ ...hotelData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...hotelData,
        amenities: hotelData.amenities.split(',').map((a) => a.trim()),
      };
      const response = await axios.post('http://localhost:5000/api/hotels', payload);
      alert('Hotel added successfully!');
      setHotelData({
        name: '',
        location: '',
        price: '',
        description: '',
        image: '',
        type: '',
        rooms: '',
        amenities: '',
        rating: '',
      });
    } catch (error) {
      alert('Failed to add hotel');
      console.error('Error adding hotel:', error.response || error.message);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/admin/bookings', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setBookings(response.data);
    } catch (error) {
      console.error('Failed to fetch bookings', error);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="admin-panel">
      <h1 className="panel-heading">Admin Panel - Add Hotel</h1>
      <form onSubmit={handleSubmit} className="hotel-form">
        <input className="input-field" type="text" name="name" value={hotelData.name} onChange={handleChange} placeholder="Hotel Name" required />
        <input className="input-field" type="text" name="location" value={hotelData.location} onChange={handleChange} placeholder="Location" required />
        <input className="input-field" type="number" name="price" value={hotelData.price} onChange={handleChange} placeholder="Price" required />
        <textarea className="input-field" name="description" value={hotelData.description} onChange={handleChange} placeholder="Description" required />
        <input className="input-field" type="text" name="image" value={hotelData.image} onChange={handleChange} placeholder="Image URL" required />
        <select className="input-field" name="type" value={hotelData.type} onChange={handleChange} required>
          <option value="">Select Type</option>
          <option value="resort">Resort</option>
          <option value="budget">Budget</option>
          <option value="luxury">Luxury</option>
        </select>
        <input className="input-field" type="number" name="rooms" value={hotelData.rooms} onChange={handleChange} placeholder="Total Rooms" required />
        <input className="input-field" type="text" name="amenities" value={hotelData.amenities} onChange={handleChange} placeholder="Amenities (comma-separated)" />
        <input className="input-field" type="number" name="rating" value={hotelData.rating} onChange={handleChange} placeholder="Rating (1-5)" min="1" max="5" />
        <button className="submit-button" type="submit">Add Hotel</button>
      </form>

      <UserApproval />

      <h2 className="section-heading">All Bookings</h2>
      <div className="booking-list">
        {bookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          bookings.map((booking) => (
            <div key={booking._id} className="booking-item">
              {booking.hotel?.image && (
                <img
                  src={booking.hotel.image}
                  alt="hotel"
                  className="booking-image"
                />
              )}
              <p><strong>Hotel:</strong> {booking.hotel?.name || booking.hotelId?.name || (typeof booking.hotelId === 'string' ? booking.hotelId : 'Unknown')}</p>
              <p><strong>User:</strong> {booking.user?.email || booking.userId?.email || (typeof booking.userId === 'string' ? booking.userId : 'Unknown')}</p>
              <p><strong>Check-in:</strong> {new Date(booking.checkInDate).toLocaleDateString()}</p>
              <p><strong>Check-out:</strong> {new Date(booking.checkOutDate).toLocaleDateString()}</p>
              <p><strong>Total Amount:</strong> ₹{booking.totalAmount}</p>
              <p><strong>Guest:</strong> {booking.guestName} (Age: {booking.guestAge}, Mobile: {booking.guestMobile})</p>
              <p><strong>Status:</strong> {booking.cancelled ? 'Cancelled' : 'Confirmed'}</p>
              <hr />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminPanel;

