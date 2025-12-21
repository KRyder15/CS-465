const mongoose = require('mongoose');

const Trip = mongoose.model('trips');

// GET /api/trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).exec();

    if (!trips || trips.length === 0) {
      return res.status(404).json({ message: 'No trips found' });
    }

    return res.status(200).json(trips);
  } catch (err) {
    return res.status(500).json({
      message: 'Error fetching trips',
      error: err.message
    });
  }
};

// GET /api/trips/:tripCode
const tripsFindByCode = async (req, res) => {
  try {
    const tripCode = req.params.tripCode;

    const trip = await Trip.findOne({ code: tripCode }).exec();

    if (!trip) {
      return res
        .status(404)
        .json({ message: 'Trip with code ' + tripCode + ' not found' });
    }

    return res.status(200).json(trip);
  } catch (err) {
    return res.status(500).json({
      message: 'Error fetching trip',
      error: err.message
    });
  }
};

// POST /api/trips (secured)
const tripsAddTrip = async (req, res) => {
  try {
    const body = req.body || {};

    if (!body.code) {
      return res.status(400).json({ message: 'Trip code is required' });
    }

    const existing = await Trip.findOne({ code: body.code }).exec();
    if (existing) {
      return res.status(409).json({ message: 'Trip code already exists' });
    }

    const trip = await Trip.create(body);
    return res.status(201).json(trip);
  } catch (err) {
    return res.status(500).json({
      message: 'Error creating trip',
      error: err.message
    });
  }
};

// PUT /api/trips/:tripCode (secured)
const tripsUpdateTrip = async (req, res) => {
  try {
    const body = req.body || {};
    const tripCode = req.params.tripCode;

    const trip = await Trip.findOneAndUpdate(
      { code: tripCode },
      body,
      { new: true, runValidators: true }
    ).exec();

    if (!trip) {
      return res
        .status(404)
        .json({ message: 'Trip with code ' + tripCode + ' not found' });
    }

    return res.status(200).json(trip);
  } catch (err) {
    return res.status(500).json({
      message: 'Error updating trip',
      error: err.message
    });
  }
};

// DELETE /api/trips/:tripCode (secured)
const tripsDeleteTrip = async (req, res) => {
  try {
    const tripCode = req.params.tripCode;

    const result = await Trip.findOneAndDelete({ code: tripCode }).exec();

    if (!result) {
      return res
        .status(404)
        .json({ message: 'Trip with code ' + tripCode + ' not found' });
    }

    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({
      message: 'Error deleting trip',
      error: err.message
    });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};