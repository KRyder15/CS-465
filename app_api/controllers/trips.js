const Trip = require('../models/travlr');

// GET /api/trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find().exec();
    return res.status(200).json(trips);
  } catch (err) {
    console.error('Error retrieving trips:', err);
    return res.status(500).json({ message: 'Error retrieving trips' });
  }
};

module.exports = {
  tripsList
};
