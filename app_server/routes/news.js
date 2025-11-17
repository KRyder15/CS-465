const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('News page coming soon');
});

module.exports = router;
