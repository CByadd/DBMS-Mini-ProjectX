const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  name: { type: String, required: true },
  bloodGroup: { type: String, required: true },
  phone: { type: String, required: true }
});

module.exports = mongoose.model('Patient', patientSchema);
