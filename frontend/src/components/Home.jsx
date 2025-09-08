// frontend/src/components/Home.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../styles/Home.css'; // ✅ import the CSS

const Home = () => {
  const [recommendedHotels, setRecommendedHotels] = useState([]);
  const [availableHotels, setAvailableHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [searchClicked, setSearchClicked] = useState(false);

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (!token) return;
      try {
        const res = await axios.get('http://localhost:5000/api/hotels/recommendations', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setRecommendedHotels(res.data);
      } catch (err) {
        console.error('Error fetching recommendations:', err);
      }
    };

    fetchRecommendations();
  }, [token]);

  const handleSearch = async () => {
    if (!checkIn || !checkOut) {
      alert("Please select both check-in and check-out dates.");
      return;
    }

    setSearchClicked(true);
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/hotels/availability', {
        checkInDate: checkIn,
        checkOutDate: checkOut,
      });
      setAvailableHotels(res.data);
    } catch (err) {
      console.error('Error fetching availability:', err);
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 2); // Allow bookings for next 6 months
  const max = maxDate.toISOString().split("T")[0];

  return (
    <div className="home-page">
      <h1 className="home-title">Welcome to Smart Stay</h1>

      <div className="date-selector">
        <label>Check-in: </label>
        <input type="date" min={today}
      max={max} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
        <label>Check-out: </label>
        <input type="date" min={checkIn || today} 
      max={max} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
        <button onClick={handleSearch}>Search</button>
      </div>

      {token && (
        <>
          <h2 className="section-title">Recommended for You</h2>
          {recommendedHotels.length > 0 ? (
            <div className="hotel-grid">
              {recommendedHotels.map((hotel) => (
                <div key={hotel._id} className="hotel-card">
                  <img src={hotel.image} alt={hotel.name} className="hotel-image" />
                  <h2 className="hotel-name">{hotel.name}</h2>
                  <p className="hotel-description">{hotel.description}</p>
                  <p><strong>Location:</strong> {hotel.location}</p>
                  <p><strong>Price:</strong> ₹{hotel.price}</p>
                  <p><strong>Type:</strong> {hotel.type}</p>
                  <Link to={`/hotel/${hotel._id}`} className="view-link">View Details</Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-recommendation">
              No recommendations yet. Book a few hotels to personalize your experience.
            </p>
          )}
        </>
      )}

      {searchClicked && (
        <>
          <h2 className="section-title">Hotels for Selected Dates</h2>
          {loading ? (
            <p className="loading-text">Checking availability...</p>
          ) : (
            <div className="hotel-grid">
              {availableHotels.map(({ hotel, isAvailable }) => (
                <div key={hotel._id} className="hotel-card">
                  <img src={hotel.image} alt={hotel.name} className="hotel-image" />
                  <h2 className="hotel-name">{hotel.name}</h2>
                  <p className="hotel-description">{hotel.description}</p>
                  <p><strong>Location:</strong> {hotel.location}</p>
                  <p><strong>Price:</strong> ₹{hotel.price}</p>
                  <p><strong>Type:</strong> {hotel.type}</p>
                  <p className={isAvailable ? 'available' : 'unavailable'}>
                    {isAvailable ? 'Available' : 'Not Available'}
                  </p>
                  <Link to={`/hotel/${hotel._id}`}>
                    <button disabled={!isAvailable} className="book-btn">
                      {isAvailable ? 'Book Now' : 'Unavailable'}
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;

