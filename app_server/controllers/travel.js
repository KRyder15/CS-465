const travelList = (req, res) => {
  res.render('travel', {
    title: 'Travlr Getaways - Travel',
    trips: [
      { name: 'Tropical Paradise', length: '7 nights', price: '$999' },
      { name: 'Mountain Escape', length: '5 nights', price: '$799' },
      { name: 'City Lights Tour', length: '3 nights', price: '$499' }
    ]
  });
};

module.exports = {
  travelList
};
