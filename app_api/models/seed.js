const fs = require('fs');
const path = require('path');

// Ensure DB and model are loaded
require('./db');
const Trip = require('./travlr');

const tripsFile = path.join(__dirname, 'trips.json');

const seed = async () => {
  try {
    const raw = fs.readFileSync(tripsFile);
    const trips = JSON.parse(raw);

    console.log('Clearing existing trips...');
    await Trip.deleteMany({});

    console.log('Inserting seed trips...');
    await Trip.insertMany(trips);

    console.log('Seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding trips:', err);
    process.exit(1);
  }
};

seed();
