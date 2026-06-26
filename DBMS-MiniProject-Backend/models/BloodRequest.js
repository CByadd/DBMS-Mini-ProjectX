const mongoose = require('mongoose');

const bloodRequestSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  patientId: { type: String, required: true },
  bloodGroup: { type: String, required: true },
  units: { type: Number, required: true },
  reason: { type: String, required: true },
  status: { type: String, default: 'pending' },
  requestedAt: { type: Date, default: Date.now },
  updatedAt: { type: Date }
});

module.exports = mongoose.model('BloodRequest', bloodRequestSchema);
