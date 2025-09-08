// backend/server.js

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db'); // Database connection
const authRoutes = require('./routes/authRoutes'); // Authentication routes
const hotelRoutes = require('./routes/hotelRoutes'); // Hotel routes
const bookingRoutes = require('./routes/bookingRoutes'); // Booking routes
const paymentRoutes = require('./routes/paymentRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// Load environment variables
dotenv.config();

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Parse JSON data in requests

// Connect to the database
connectDB();

// Routes
app.use('/api/auth', authRoutes); // Authentication routes
app.use('/api/hotels', hotelRoutes); // Hotel CRUD routes
app.use('/api/bookings', bookingRoutes); // Booking routes
app.use('/api/payment', paymentRoutes);

app.use('/api/admin', adminRoutes);

// Set the port from environment or default to 5000
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
