const express = require('express');
const router = express.Router();
const bloodController = require('../controllers/bloodController');
const { auth, adminOnly } = require('../middleware/auth');

// Stock
router.get('/stock', auth, bloodController.getStock);

// Donations
router.post('/donate', auth, bloodController.recordDonation);
router.get('/donations', auth, bloodController.getDonationHistory);

// Requests
router.post('/request', auth, bloodController.createRequest);
router.get('/requests', auth, bloodController.getRequests);
router.patch('/requests/:id', auth, adminOnly, bloodController.updateRequestStatus);

// Analytics
router.get('/analytics', auth, adminOnly, bloodController.getAnalytics);

module.exports = router;
