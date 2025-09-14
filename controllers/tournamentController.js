const Tournament = require('../models/Tournament');
const User = require('../models/User');

// Create tournament
exports.createTournament = async (req, res) => {
  try {
    const { title, entryFee, seats, startAt } = req.body;
    const t = new Tournament({ title, entryFee, seats, startAt });
    await t.save();
    res.json({ message: 'Tournament created', tournament: t });
  } catch (err) {
    res.status(500).json({ message: 'Error creating tournament', error: err.message });
  }
};

// Get all tournaments
exports.getTournaments = async (req, res) => {
  try {
    const tournaments = await Tournament.find();
    res.json(tournaments);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching tournaments', error: err.message });
  }
};

// Join tournament
exports.joinTournament = async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id);
    const user = await User.findById(req.user.id);

    if (!tournament) return res.status(404).json({ message: 'Tournament not found' });
    if (user.balance < tournament.entryFee) return res.status(400).json({ message: 'Insufficient balance' });
    if (!Array.isArray(tournament.players)) tournament.players = [];
    if (tournament.players.length >= tournament.seats) return res.status(400).json({ message: 'Seats full' });

    // Prevent duplicate join
    if (tournament.players.some(p => p.user.toString() === user._id.toString())) {
      return res.status(400).json({ message: 'Already joined' });
    }

    user.balance -= tournament.entryFee;
    tournament.players.push({ user: user._id, ff_uid: user.ff_uid });

    await user.save();
    await tournament.save();

    res.json({ message: 'Joined tournament successfully', tournament });
  } catch (err) {
    res.status(500).json({ message: 'Error joining tournament', error: err.message });
  }
};