const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createTournament, getTournaments, joinTournament } = require('../controllers/tournamentController');

router.get('/', getTournaments);
router.post('/', auth, createTournament);
router.post('/:id/join', auth, joinTournament);

module.exports = router;
