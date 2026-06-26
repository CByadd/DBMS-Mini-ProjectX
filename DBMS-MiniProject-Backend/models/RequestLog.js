const mongoose = require('mongoose');

const requestLogSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  requestId: { type: String, required: true },
  action: { type: String, required: true },
  adminId: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RequestLog', requestLogSchema);
