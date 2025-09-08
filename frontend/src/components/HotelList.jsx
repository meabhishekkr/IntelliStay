// frontend/src/components/HotelList.jsx

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../styles/HotelList.css'; // ✅ Updated import path if you store all CSS in one folder

const HotelList = () => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/hotels')
      .then((response) => setHotels(response.data))
      .catch((error) => console.error('Error fetching hotels:', error));
  }, []);

  return (
    <div className="hotel-list-container">
      <h1 className="hotel-list-title">Available Hotels</h1>
      <ul className="hotel-list">
        {hotels.map((hotel) => (
          <li key={hotel._id} className="hotel-card">
            <img src={hotel.image} alt={hotel.name} className="hotel-card-image" />
            <h2 className="hotel-card-name">{hotel.name}</h2>
            <p className="hotel-card-location">{hotel.location}</p>
            <p className="hotel-card-price">₹{hotel.price}</p>
            <Link to={`/hotel/${hotel._id}`} className="hotel-card-link">View Details</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HotelList;

