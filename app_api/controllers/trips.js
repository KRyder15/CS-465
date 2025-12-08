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

module.exports = {
  tripsList,
  tripsFindByCode
};