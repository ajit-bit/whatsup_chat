const express = require('express');
const Customer = require('../models/Customer');
const Message = require('../models/Message');
const { getQAAnswer, getConversationalResponse } = require('../services/model');
const { sendMessage } = require('../services/twilio');

const router = express.Router();

// Twilio WhatsApp webhook (POST)
router.post('/', async (req, res) => {
  console.log('\n=== Webhook Received ===');
  console.log('Timestamp:', new Date().toISOString());
  console.log('Request body:', JSON.stringify(req.body, null, 2));

  const { From, Body } = req.body; // From Twilio

  if (!From || !Body) {
    console.error('❌ Missing From or Body in webhook request');
    return res.status(400).send('Missing required fields');
  }

  const phoneNumber = From.replace('whatsapp:', '');
  console.log(`📱 Phone: ${phoneNumber}`);
  console.log(`💬 Message: ${Body}`);

  try {
    // Find or create customer
    let customer = await Customer.findOne({ phoneNumber });
    if (!customer) {
      console.log('👤 Creating new customer...');
      customer = new Customer({ phoneNumber });
      await customer.save();
      console.log(`✓ Customer created: ${customer._id}`);
    } else {
      console.log(`✓ Existing customer found: ${customer._id}`);
    }

    // Save incoming message
    const incomingMessage = new Message({ customerId: customer._id, content: Body, fromBot: false });
    await incomingMessage.save();
    console.log(`✓ Incoming message saved: ${incomingMessage._id}`);

    // Update lastMessage
    customer.lastMessage = new Date();
    await customer.save();

    // Bot response logic
    let response = 'Sorry, I didn\'t understand that.'; // Default fallback

    // Define context for Q&A
    const context = `
      Our support hours are 9 AM to 5 PM, Monday to Friday.
      Our address is 123 Main St, Springfield, USA.
      Contact us at support@example.com or call +1-800-555-1234.
      We offer customer support for product inquiries, refunds, and technical issues.
    `;

    // Check if the message is a question (simple heuristic: ends with '?')
    const isQuestion = Body.trim().endsWith('?');
    console.log(`ℹ️ Message is ${isQuestion ? 'a question' : 'conversational'}`);

    try {
      console.log('🤖 Attempting AI response with HuggingFace...');

      if (isQuestion) {
        // Try Q&A first for questions
        const qaResult = await getQAAnswer(Body, context);
        if (qaResult) {
          response = qaResult;
          console.log('✓ Using HuggingFace Q&A response:', response);
        } else {
          console.log('⚠️ Q&A response not found, trying conversational...');
          const convResult = await getConversationalResponse(Body);
          if (convResult) {
            response = convResult;
            console.log('✓ Using HuggingFace conversational response:', response);
          }
        }
      } else {
        // Try conversational response for non-questions
        const convResult = await getConversationalResponse(Body);
        if (convResult) {
          response = convResult;
          console.log('✓ Using HuggingFace conversational response:', response);
        } else {
          // Rule-based fallback for greetings
          const lowerBody = Body.toLowerCase();
          if (lowerBody.includes('hello') || lowerBody.includes('hi')) {
            response = 'Hello! How can I assist you today?';
            console.log('🤖 Using greeting fallback');
          } else if (lowerBody.includes('bye') || lowerBody.includes('goodbye')) {
            response = 'Goodbye! Have a great day!';
            console.log('🤖 Using goodbye fallback');
          }
        }
      }
    } catch (aiError) {
      console.error('⚠️ AI error, using fallback:', aiError.message);
      // Rule-based fallback
      const lowerBody = Body.toLowerCase();
      if (lowerBody.includes('hello') || lowerBody.includes('hi')) {
        response = 'Hello! How can I assist you today?';
        console.log('🤖 Using greeting fallback');
      } else if (lowerBody.includes('bye') || lowerBody.includes('goodbye')) {
        response = 'Goodbye! Have a great day!';
        console.log('🤖 Using goodbye fallback');
      }
    }

    console.log(`📤 Sending response: ${response}`);

    // Send response via Twilio
    await sendMessage(From, response);
    console.log('✓ Message sent via Twilio');

    // Save bot response
    const botMessage = new Message({ customerId: customer._id, content: response, fromBot: true });
    await botMessage.save();
    console.log(`✓ Bot message saved: ${botMessage._id}`);

    console.log('✅ Webhook processed successfully\n');
    res.status(200).send('OK');
  } catch (err) {
    console.error('❌ Webhook error:', err.message);
    console.error('Stack:', err.stack);
    res.status(500).send('Error');
  }
});

module.exports = router;