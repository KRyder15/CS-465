const express = require('express');
const router = express.Router();

const ctrlTrips = require('../controllers/trips');

// GET /api/trips
router
  .route('/trips')
  .get(ctrlTrips.tripsList);

// GET /api/trips/:tripCode
router
  .route('/trips/:tripCode')
  .get(ctrlTrips.tripsFindByCode);

module.exports = router;
