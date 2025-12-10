const dotenv = require('dotenv');
const axios = require('axios');

dotenv.config();

async function getBotReply(message) {
  try {
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/distilgpt2",
      { inputs: message },
      { headers: { Authorization: `Bearer ${process.env.HF_API_KEY}` } }
    );

    const botReply = response.data[0]?.generated_text || "Sorry, I can't reply right now.";
    console.log("Assistant reply:", botReply);

  } catch (error) {
    console.error("❌ Hugging Face API error:", error.response?.data || error.message);
  }
}

// Test
getBotReply("Hello, how are you?");
