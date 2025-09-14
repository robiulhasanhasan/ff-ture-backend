




const Tournament = require('../models/Tournament');
const Transaction = require('../models/Transaction');
const User = require('../models/User');

// Approve or reject deposit (single endpoint)
exports.verifyDeposit = async (req, res) => {
  try {
    const { id, action } = req.body; // action: 'approve' or 'reject'
    const transaction = await Transaction.findById(id);

    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    if (transaction.status !== 'pending') return res.status(400).json({ message: 'Already processed' });

    // Use correct user reference
    const user = await User.findById(transaction.userId);
    if (action === 'approve') {
      user.balance += transaction.amount;
      await user.save();
      transaction.status = 'approved';
    } else {
      transaction.status = 'rejected';
    }
    await transaction.save();

    res.json({ message: `Transaction ${action}ed successfully` });
  } catch (err) {
    res.status(500).json({ message: 'Error verifying deposit', error: err.message });
  }
};

// Get pending deposits
exports.getPendingDeposits = async (req, res) => {
  try {
    const deposits = await Transaction.find({ type: "deposit", status: "pending" }).populate("userId", "phone");
    res.json(deposits.map(d => ({
      _id: d._id,
      transactionId: d.transactionId,
      amount: d.amount,
      user: { phone: d.userId.phone }
    })));
  } catch (err) {
    res.status(500).json({ message: 'Error fetching deposits', error: err.message });
  }
};

// Approve deposit
exports.approveDeposit = async (req, res) => {
  try {
    const trx = await Transaction.findById(req.params.id);
    if (!trx || trx.status !== "pending") return res.status(400).json({ message: "Invalid request" });

    const user = await User.findById(trx.userId);
    user.balance += trx.amount;
    await user.save();

    trx.status = "approved";
    await trx.save();

    res.json({ message: "Deposit approved" });
  } catch (err) {
    res.status(500).json({ message: 'Error approving deposit', error: err.message });
  }
};

// Reject deposit
exports.rejectDeposit = async (req, res) => {
  try {
    const trx = await Transaction.findById(req.params.id);
    if (!trx || trx.status !== "pending") return res.status(400).json({ message: "Invalid request" });

    trx.status = "rejected";
    await trx.save();

    res.json({ message: "Deposit rejected" });
  } catch (err) {
    res.status(500).json({ message: 'Error rejecting deposit', error: err.message });
  }
};