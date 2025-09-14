const Transaction = require('../models/Transaction');
const User = require('../models/User');

// ✅ Deposit create করার জন্য
exports.createDeposit = async (req, res) => {
  try {
    const { transactionId, amount } = req.body; // frontend এর সাথে match

    console.log("Deposit API Hit", req.body); // Debugging

    if (!transactionId || !amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({ message: '❌ Valid transaction ID এবং amount দিন' });
    }

    const transaction = new Transaction({
      user: req.user.id,
      tx_id: transactionId, // MongoDB তে save হবে
      amount
    });

    await transaction.save();

    res.json({
      message: '✅ Deposit submitted, waiting for admin approval',
      transaction
    });
  } catch (err) {
    console.error("Deposit Error:", err);
    res.status(500).json({ message: 'Error submitting deposit', error: err.message });
  }
};

// ✅ User এর নিজের সব ট্রানজেকশন দেখানোর জন্য
exports.getMyTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching transactions', error: err.message });
  }
};
