// backend/controllers/recommendController.js
const axios = require('axios');
const Hotel = require('../models/Hotel');



const getRecommendations = async (req, res) => {
  try {
    const { id: userId } = req.user;
    const { data } = await axios.post('http://localhost:5001/recommend', { userId });

    // Populate hotels from IDs
    const hotels = await Hotel.find({ _id: { $in: data.recommendations } });

    res.json(hotels);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Recommendation error' });
  }
};

module.exports = {getRecommendations,};
