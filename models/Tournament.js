const mongoose = require('mongoose');

const tournamentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  entryFee: { type: Number, required: true },
  seats: { type: Number, required: true },
  startAt: { type: Date, required: true },
  players: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    ff_uid: String,
    screenshot: String,
    kills: Number,
    rank: Number
  }]
}, { timestamps: true });

module.exports = mongoose.model('Tournament', tournamentSchema);
