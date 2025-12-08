// Module 5 - Travel Controller Using API Instead of JSON File

const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
};

const travel = async (req, res) => {
  try {
    // Call the API
    const response = await fetch(tripsEndpoint, options);

    // Bad API response (400s, 500s)
    if (!response.ok) {
      return res
        .status(response.status)
        .send(`API error: ${response.status} ${response.statusText}`);
    }

    // Parse JSON result
    const trips = await response.json();

    // Error condition 1: API did not return an array
    if (!Array.isArray(trips)) {
      return res
        .status(500)
        .send('API returned invalid data format (expected an array).');
    }

    // Error condition 2: empty list
    if (trips.length === 0) {
      return res.render('travel', {
        title: 'Travlr Getaways - Travel',
        trips: [],
        message: 'No trips available in the database.'
      });
    }

    // Success: render the travel page
    res.render('travel', {
      title: 'Travlr Getaways - Travel',
      trips: trips
    });

  } catch (err) {
    // Fetch/network error
    res.status(500).send(`Server error calling API: ${err.message}`);
  }
};

module.exports = {
  travel
};
