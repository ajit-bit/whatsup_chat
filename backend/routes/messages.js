const express = require('express');
const Message = require('../models/Message');
const Customer = require('../models/Customer');
const authMiddleware = require('../middleware/auth');
const { sendMessage } = require('../services/twilio');

const router = express.Router();

// Get messages for a customer (protected)
router.get('/:customerId', authMiddleware, async (req, res) => {
  try {
    const messages = await Message.find({ customerId: req.params.customerId }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Send message (protected)
router.post('/send-message', authMiddleware, async (req, res) => {
  const { to, body, customerId } = req.body;
  try {
    await sendMessage(to, body);
    const message = new Message({ customerId, content: body, fromBot: true });
    await message.save();

    // Update customer lastMessage
    await Customer.findByIdAndUpdate(customerId, { lastMessage: new Date() });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to send message' });
  }
});

module.exports = router;