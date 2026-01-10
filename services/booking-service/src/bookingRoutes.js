// services/booking-service/src/route.js
const express = require('express');
const router = express.Router();

// Example route
router.get('/', (req, res) => {
  res.send('Hello from booking!');
});

// Add more routes here, e.g. booking creation, listing, etc.

module.exports = router;  // ✅ Important: export the router
