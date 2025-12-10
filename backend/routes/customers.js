const express = require('express');
const Customer = require('../models/Customer');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all customers (protected)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const customers = await Customer.find().sort({ lastMessage: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;