const express = require('express');
const Message = require('../models/Message');
const Customer = require('../models/Customer');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get analytics (protected)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const totalMessages = await Message.countDocuments();
    const totalCustomers = await Customer.countDocuments();
    
    // Calculate average response time (simplified)
    const messages = await Message.find().sort({ createdAt: -1 }).limit(100);
    let totalResponseTime = 0;
    let responseCount = 0;
    
    for (let i = 0; i < messages.length - 1; i++) {
      if (!messages[i].fromBot && messages[i + 1].fromBot) {
        const responseTime = new Date(messages[i + 1].createdAt) - new Date(messages[i].createdAt);
        totalResponseTime += responseTime;
        responseCount++;
      }
    }
    
    const avgResponseTime = responseCount > 0 
      ? Math.round(totalResponseTime / responseCount / 1000 / 60) // in minutes
      : 0;

    res.json({
      messageCount: totalMessages,
      customerCount: totalCustomers,
      avgResponseTime: `${avgResponseTime}min`
    });
  } catch (err) {
    console.error('Analytics error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Debug endpoint - get database state
router.get('/debug', authMiddleware, async (req, res) => {
  try {
    const customers = await Customer.find();
    const messages = await Message.find();
    
    // Find orphaned messages
    const orphanedMessages = [];
    for (const msg of messages) {
      if (msg.customerId) {
        const customerExists = await Customer.findById(msg.customerId);
        if (!customerExists) {
          orphanedMessages.push(msg);
        }
      }
    }

    res.json({
      totalCustomers: customers.length,
      totalMessages: messages.length,
      orphanedMessages: orphanedMessages.length,
      customers: customers,
      orphanedMessageIds: orphanedMessages.map(m => m._id)
    });
  } catch (err) {
    console.error('Debug error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
