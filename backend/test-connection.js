const axios = require('axios');

async function testWebhook() {
  console.log('\n=== Testing Webhook Connection ===\n');
  
  // Test 1: Local backend
  console.log('Test 1: Testing local backend...');
  try {
    const response = await axios.post('http://localhost:5000/api/webhook', {
      From: 'whatsapp:+1234567890',
      Body: 'Test message'
    });
    console.log('✓ Local backend is working!');
    console.log('Response:', response.data);
  } catch (err) {
    console.log('✗ Local backend failed!');
    console.log('Error:', err.message);
    if (err.code === 'ECONNREFUSED') {
      console.log('\n⚠️  Backend server is NOT running!');
      console.log('   Run: npm start');
    }
  }
  
  console.log('\n---\n');
  
  // Test 2: ngrok URL
  console.log('Test 2: Testing ngrok URL...');
  try {
    const response = await axios.post('https://underbeaten-joycelyn-subpeltately.ngrok-free.dev/api/webhook', {
      From: 'whatsapp:+1234567890',
      Body: 'Test message'
    });
    console.log('✓ ngrok URL is working!');
    console.log('Response:', response.data);
  } catch (err) {
    console.log('✗ ngrok URL failed!');
    console.log('Error:', err.message);
    if (err.response) {
      console.log('Status:', err.response.status);
      console.log('Data:', err.response.data);
    }
  }
  
  console.log('\n=== Test Complete ===\n');
}

testWebhook();
