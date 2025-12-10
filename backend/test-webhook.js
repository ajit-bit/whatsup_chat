require('dotenv').config();
const axios = require('axios');
const twilio = require('twilio');

// Test 1: Verify Twilio Credentials
async function testTwilioCredentials() {
  console.log('\n=== Test 1: Twilio Credentials ===');
  
  const sid = process.env.TWILIO_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const phoneNumber = process.env.TWILIO_PHONE_NUMBER;
  
  console.log(`SID: ${sid ? '✓ Set' : '✗ Missing'}`);
  console.log(`Auth Token: ${authToken ? '✓ Set' : '✗ Missing'}`);
  console.log(`Phone Number: ${phoneNumber || '✗ Missing'}`);
  
  if (!sid || !authToken || !phoneNumber) {
    console.log('❌ Twilio credentials are incomplete!');
    return false;
  }
  
  try {
    const client = twilio(sid, authToken);
    
    // Try to fetch account info to verify credentials
    const account = await client.api.accounts(sid).fetch();
    console.log(`✓ Twilio credentials are valid`);
    console.log(`  Account Status: ${account.status}`);
    console.log(`  Account Name: ${account.friendlyName}`);
    return true;
  } catch (err) {
    console.log('❌ Twilio credentials are invalid!');
    console.log(`  Error: ${err.message}`);
    return false;
  }
}

// Test 2: Check if backend server is running
async function testBackendServer() {
  console.log('\n=== Test 2: Backend Server ===');
  
  try {
    const response = await axios.get('http://localhost:5000/api/webhook', {
      validateStatus: () => true // Accept any status
    });
    
    // Webhook should respond to GET (even if it expects POST)
    console.log(`✓ Backend server is running on port 5000`);
    console.log(`  Response status: ${response.status}`);
    return true;
  } catch (err) {
    console.log('❌ Backend server is NOT running!');
    console.log('  Please start the server: npm start');
    return false;
  }
}

// Test 3: Simulate a webhook call
async function testWebhookEndpoint() {
  console.log('\n=== Test 3: Webhook Endpoint ===');
  
  const testPayload = {
    From: 'whatsapp:+1234567890',
    Body: 'Hello, this is a test message'
  };
  
  try {
    const response = await axios.post('http://localhost:5000/api/webhook', testPayload, {
      headers: { 'Content-Type': 'application/json' }
    });
    
    console.log(`✓ Webhook endpoint is working`);
    console.log(`  Response: ${response.data}`);
    console.log(`  Status: ${response.status}`);
    console.log('\n  A test customer should now appear in your dashboard!');
    return true;
  } catch (err) {
    console.log('❌ Webhook endpoint failed!');
    console.log(`  Error: ${err.response?.data || err.message}`);
    return false;
  }
}

// Test 4: Check Twilio webhook configuration
async function checkTwilioWebhookConfig() {
  console.log('\n=== Test 4: Twilio Webhook Configuration ===');
  
  const sid = process.env.TWILIO_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const phoneNumber = process.env.TWILIO_PHONE_NUMBER.replace('whatsapp:', '');
  
  try {
    const client = twilio(sid, authToken);
    
    // Get incoming phone numbers
    const numbers = await client.incomingPhoneNumbers.list();
    
    const twilioNumber = numbers.find(n => n.phoneNumber === phoneNumber);
    
    if (twilioNumber) {
      console.log(`✓ Found Twilio number: ${twilioNumber.phoneNumber}`);
      console.log(`  SMS URL: ${twilioNumber.smsUrl || 'Not set'}`);
      console.log(`  Voice URL: ${twilioNumber.voiceUrl || 'Not set'}`);
      
      if (!twilioNumber.smsUrl) {
        console.log('\n⚠️  WARNING: No webhook URL configured in Twilio!');
        console.log('  You need to configure the webhook in Twilio Console:');
        console.log('  1. Go to: https://console.twilio.com/us1/develop/sms/services');
        console.log('  2. Find your WhatsApp Sandbox or number');
        console.log('  3. Set webhook URL to: http://your-server-url/api/webhook');
        console.log('\n  For local testing, use ngrok:');
        console.log('  - Install ngrok: https://ngrok.com/download');
        console.log('  - Run: ngrok http 5000');
        console.log('  - Copy the https URL and add /api/webhook');
      }
    } else {
      console.log('⚠️  Could not find the configured phone number in your account');
      console.log('  Available numbers:');
      numbers.forEach(n => console.log(`  - ${n.phoneNumber}`));
    }
    
    return true;
  } catch (err) {
    console.log('❌ Could not check Twilio configuration');
    console.log(`  Error: ${err.message}`);
    return false;
  }
}

// Main test runner
async function runTests() {
  console.log('╔════════════════════════════════════════════╗');
  console.log('║   WhatsApp Bot Webhook Connection Test    ║');
  console.log('╚════════════════════════════════════════════╝');
  
  const results = {
    credentials: await testTwilioCredentials(),
    server: await testBackendServer(),
    webhook: false,
    config: false
  };
  
  if (results.server) {
    results.webhook = await testWebhookEndpoint();
  }
  
  if (results.credentials) {
    results.config = await checkTwilioWebhookConfig();
  }
  
  console.log('\n╔════════════════════════════════════════════╗');
  console.log('║              Test Summary                  ║');
  console.log('╚════════════════════════════════════════════╝');
  console.log(`Twilio Credentials: ${results.credentials ? '✓ PASS' : '✗ FAIL'}`);
  console.log(`Backend Server:     ${results.server ? '✓ PASS' : '✗ FAIL'}`);
  console.log(`Webhook Endpoint:   ${results.webhook ? '✓ PASS' : '✗ FAIL'}`);
  console.log(`Twilio Config:      ${results.config ? '✓ CHECKED' : '✗ FAIL'}`);
  
  console.log('\n╔════════════════════════════════════════════╗');
  console.log('║           Next Steps                       ║');
  console.log('╚════════════════════════════════════════════╝');
  
  if (!results.server) {
    console.log('1. Start your backend server:');
    console.log('   cd backend && npm start');
  }
  
  if (results.webhook) {
    console.log('1. Check your dashboard - a test customer should appear');
    console.log('2. For production: Configure Twilio webhook with your public URL');
  }
  
  console.log('\nFor local testing with real WhatsApp:');
  console.log('1. Install ngrok: npm install -g ngrok');
  console.log('2. Run: ngrok http 5000');
  console.log('3. Copy the https URL (e.g., https://abc123.ngrok.io)');
  console.log('4. Go to Twilio WhatsApp Sandbox: https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn');
  console.log('5. Set "When a message comes in" to: https://abc123.ngrok.io/api/webhook');
  console.log('6. Send a WhatsApp message to your Twilio number');
  
  process.exit(0);
}

runTests();
