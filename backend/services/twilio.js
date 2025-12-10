const twilio = require('twilio');

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

// Send message via Twilio
async function sendMessage(to, body) {
  try {
    await client.messages.create({
      from: process.env.TWILIO_PHONE_NUMBER,
      to,
      body,
    });
  } catch (err) {
    console.error('Twilio send error:', err);
    throw err;
  }
}

module.exports = { sendMessage };