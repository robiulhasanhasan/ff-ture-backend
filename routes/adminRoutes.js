const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  verifyDeposit,
  getPendingDeposits,
  approveDeposit,
  rejectDeposit
} = require('../controllers/adminController');

// Admin verification for deposits
router.post('/transactions/verify', auth, verifyDeposit);

// Get all pending deposits
router.get('/deposits', auth, getPendingDeposits);

// Approve a deposit
router.post('/deposit/approve/:id', auth, approveDeposit);

// Reject a deposit
router.post('/deposit/reject/:id', auth, rejectDeposit);

module.exports = router;