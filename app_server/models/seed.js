const mongoose = require('./db');      // sets up the connection
const Trip = require('./travlr');      // our Trip model
const fs = require('fs');
const path = require('path');

// Path to your trips.json file
const tripsPath = path.join(__dirname, '..', '..', 'data', 'trips.json');
const tripsData = JSON.parse(fs.readFileSync(tripsPath, 'utf8'));

async function seed() {
  try {
    console.log('Clearing existing trips...');
    await Trip.deleteMany({});

    console.log('Mongoose connected to mongodb://127.0.0.1/travlr');
    console.log('Inserting seed trips...');
    const result = await Trip.insertMany(tripsData);

    console.log(`${result.length} trips inserted.`);
  } catch (err) {
    console.error('Error seeding trips:', err);
  } finally {
    try {
      await mongoose.connection.close();
      console.log('Mongoose connection closed after seeding.');
    } catch (closeErr) {
      console.error('Error closing connection:', closeErr);
    }
  }
}

seed();
