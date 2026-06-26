const mongoose = require('mongoose');

const donorSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  name: { type: String, required: true },
  bloodGroup: { type: String, required: true },
  lastDonation: { type: Date, default: null },
  status: { type: String, default: 'eligible' }
});

module.exports = mongoose.model('Donor', donorSchema);
