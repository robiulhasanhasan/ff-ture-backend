const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createDeposit, getMyTransactions } = require('../controllers/transactionController');

router.post('/deposit', auth, createDeposit);
router.get('/my', auth, getMyTransactions);

module.exports = router;
