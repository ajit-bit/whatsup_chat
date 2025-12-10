const axios = require('axios');

const GROQ_API_BASE = 'https://api.groq.com/openai/v1';
const GROQ_API_KEY = process.env.GROQ_API_KEY;

/**
 * Generate a conversational reply using Groq's Llama model
 * @param {string} message - User's WhatsApp message
 * @param {Array<{role: string, content: string}>} conversationHistory - conversation so far
 */
async function getConversationalResponse(message, conversationHistory = []) {
  try {
    console.log('🤖 Calling Groq Chat API for WhatsApp response...');

    const messages = [
      { role: 'system', content: 'You are a friendly WhatsApp chatbot that helps users politely and briefly.' },
      ...conversationHistory,
      { role: 'user', content: message }
    ];

    const payload = {
      model: 'llama-3.1-8b-instant', // ⚡ Recommended for WhatsApp bots
      messages,
      temperature: 0.7,
      max_completion_tokens: 300,
      top_p: 1.0,
      stream: false
    };

    const response = await axios.post(
      `${GROQ_API_BASE}/chat/completions`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        timeout: 15000
      }
    );

    const generatedText = response.data.choices?.[0]?.message?.content?.trim();
    if (!generatedText) return "Sorry, I’m not sure what to say right now.";

    console.log(`💬 Reply: ${generatedText}`);
    return generatedText;

  } catch (err) {
    console.error('❌ Groq API error:', err.response?.data || err.message);
    return "Sorry, I’m having trouble responding right now.";
  }
}

module.exports = { getConversationalResponse };
