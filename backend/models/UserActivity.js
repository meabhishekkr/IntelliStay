// backend/models/UserActivity.js

const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true },
  recentViewedHotels: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Hotel' }]
});

module.exports = mongoose.model('UserActivity', activitySchema);
