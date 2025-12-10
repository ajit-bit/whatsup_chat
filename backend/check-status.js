const axios = require('axios');

async function checkStatus() {
  console.log('\n╔════════════════════════════════════════════╗');
  console.log('║     Webhook Connection Diagnostics         ║');
  console.log('╚════════════════════════════════════════════╝\n');
  
  // Check 1: Is backend running?
  console.log('1. Checking if backend is running...');
  try {
    const response = await axios.get('http://localhost:5000/api/customers', {
      validateStatus: () => true
    });
    console.log('   ✓ Backend server is running on port 5000');
    console.log(`   Status: ${response.status}`);
  } catch (err) {
    console.log('   ✗ Backend server is NOT running!');
    console.log('   Error:', err.message);
    console.log('\n   ACTION: Run "npm start" in backend folder\n');
    return;
  }
  
  console.log('\n2. Testing webhook endpoint locally...');
  try {
    const response = await axios.post('http://localhost:5000/api/webhook', {
      From: 'whatsapp:+1234567890',
      Body: 'Test'
    }, {
      headers: { 'Content-Type': 'application/json' }
    });
    console.log('   ✓ Local webhook is working!');
    console.log('   Response:', response.data);
  } catch (err) {
    console.log('   ✗ Local webhook failed!');
    console.log('   Error:', err.response?.data || err.message);
  }
  
  console.log('\n3. Testing ngrok URL...');
  try {
    const response = await axios.post(
      'https://underbeaten-joycelyn-subpeltately.ngrok-free.dev/api/webhook',
      {
        From: 'whatsapp:+1234567890',
        Body: 'Test'
      },
      {
        headers: { 
          'Content-Type': 'application/json',
          'User-Agent': 'TwilioProxy/1.1'
        }
      }
    );
    console.log('   ✓ ngrok URL is working!');
    console.log('   Response:', response.data);
  } catch (err) {
    console.log('   ✗ ngrok URL failed!');
    if (err.response) {
      console.log('   Status:', err.response.status);
      console.log('   Error:', err.response.data);
    } else {
      console.log('   Error:', err.message);
    }
  }
  
  console.log('\n4. Checking ngrok web interface...');
  try {
    const response = await axios.get('http://127.0.0.1:4040/api/tunnels');
    const tunnels = response.data.tunnels;
    if (tunnels.length > 0) {
      console.log('   ✓ ngrok is running');
      tunnels.forEach(tunnel => {
        console.log(`   Public URL: ${tunnel.public_url}`);
        console.log(`   Forwarding to: ${tunnel.config.addr}`);
      });
    } else {
      console.log('   ⚠️  No active tunnels found');
    }
  } catch (err) {
    console.log('   ✗ Cannot connect to ngrok web interface');
    console.log('   Make sure ngrok is running');
  }
  
  console.log('\n╔════════════════════════════════════════════╗');
  console.log('║              Recommendations               ║');
  console.log('╚════════════════════════════════════════════╝\n');
  console.log('If webhook is not working:');
  console.log('1. Check backend terminal for webhook logs');
  console.log('2. Check ngrok terminal for incoming requests');
  console.log('3. Verify Twilio webhook URL is correct');
  console.log('4. Make sure you clicked "Save" in Twilio\n');
}

checkStatus();
