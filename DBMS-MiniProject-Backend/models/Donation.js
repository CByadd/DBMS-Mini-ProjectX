const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  donorId: { type: String, required: true },
  units: { type: Number, required: true },
  bloodGroup: { type: String, required: true },
  date: { type: Date, default: Date.now },
  status: { type: String, default: 'completed' }
});

module.exports = mongoose.model('Donation', donationSchema);
