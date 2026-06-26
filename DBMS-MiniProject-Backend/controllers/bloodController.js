const { v4: uuidv4 } = require('uuid');

const BloodStock = require('../models/BloodStock');
const Donation = require('../models/Donation');
const BloodRequest = require('../models/BloodRequest');
const Donor = require('../models/Donor');
const RequestLog = require('../models/RequestLog');

// --- Blood Stock ---
exports.getStock = async (req, res) => {
  try {
    const stock = await BloodStock.find({});
    // Convert array to object { "A+": units } format to keep compatibility with frontend
    const stockObj = {};
    stock.forEach(item => {
      stockObj[item.bloodGroup] = item.units;
    });
    res.json(stockObj);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stock' });
  }
};

// --- Donations ---
exports.recordDonation = async (req, res) => {
  try {
    const { donorId, units, bloodGroup } = req.body;
    
    // Create donation record
    const donation = new Donation({
      id: uuidv4(),
      donorId,
      units: parseInt(units),
      bloodGroup,
      status: 'completed'
    });
    
    await donation.save();
    
    // Update blood stock
    let stock = await BloodStock.findOne({ bloodGroup });
    if (stock) {
      stock.units += parseInt(units);
      stock.lastUpdated = Date.now();
      await stock.save();
    } else {
      stock = new BloodStock({
        bloodGroup,
        units: parseInt(units)
      });
      await stock.save();
    }
    
    // Update donor status/last donation
    const donor = await Donor.findOne({ $or: [{ id: donorId }, { userId: donorId }] });
    if (donor) {
      donor.lastDonation = donation.date;
      await donor.save();
    }

    res.status(201).json(donation);
  } catch (error) {
    res.status(500).json({ message: 'Error recording donation', error: error.message });
  }
};

exports.getDonationHistory = async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const donations = await Donation.find({});
      res.json(donations);
    } else {
      // Find donor record for this user
      const donor = await Donor.findOne({ userId: req.user.id });
      if (!donor) return res.json([]);
      
      const userDonations = await Donation.find({ donorId: donor.id });
      res.json(userDonations);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching donations' });
  }
};

// --- Blood Requests ---
exports.createRequest = async (req, res) => {
  try {
    const { bloodGroup, units, reason, patientId } = req.body;
    
    const request = new BloodRequest({
      id: uuidv4(),
      patientId: patientId || req.user.id,
      bloodGroup,
      units: parseInt(units),
      reason,
      status: 'pending'
    });
    
    await request.save();
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: 'Error creating request' });
  }
};

exports.getRequests = async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const requests = await BloodRequest.find({});
      res.json(requests);
    } else {
      const userRequests = await BloodRequest.find({ patientId: req.user.id });
      res.json(userRequests);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching requests' });
  }
};

exports.updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'approved', 'rejected'
    
    const request = await BloodRequest.findOne({ id });
    if (!request) return res.status(404).json({ message: 'Request not found' });
    
    if (status === 'approved') {
      const stock = await BloodStock.findOne({ bloodGroup: request.bloodGroup });
      if (!stock || stock.units < request.units) {
        return res.status(400).json({ message: 'Insufficient blood stock' });
      }
      
      // Deduct from stock
      stock.units -= request.units;
      stock.lastUpdated = Date.now();
      await stock.save();
    }
    
    request.status = status;
    request.updatedAt = Date.now();
    await request.save();
    
    // Log the change
    const log = new RequestLog({
      id: uuidv4(),
      requestId: id,
      action: status,
      adminId: req.user.id
    });
    await log.save();
    
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Error updating request' });
  }
};

// --- Analytics ---
exports.getAnalytics = async (req, res) => {
  try {
    const totalDonors = await Donor.countDocuments();
    const pendingRequests = await BloodRequest.countDocuments({ status: 'pending' });
    const totalDonations = await Donation.countDocuments();
    
    const stockDocs = await BloodStock.find({});
    const stock = {};
    stockDocs.forEach(item => {
      stock[item.bloodGroup] = item.units;
    });
    
    const recentDonations = await Donation.find().sort({ date: -1 }).limit(5);
    
    res.json({
      totalDonors,
      pendingRequests,
      totalDonations,
      stock,
      recentDonations
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching analytics' });
  }
};
