require('dotenv').config();

console.log('\n╔════════════════════════════════════════════╗');
console.log('║   WhatsApp Bot Setup Verification         ║');
console.log('╚════════════════════════════════════════════╝\n');

// Check environment variables
console.log('=== Environment Variables ===');
console.log(`PORT:                ${process.env.PORT || '❌ Not set'}`);
console.log(`MONGO_URI:           ${process.env.MONGO_URI ? '✓ Set' : '❌ Not set'}`);
console.log(`JWT_SECRET:          ${process.env.JWT_SECRET ? '✓ Set' : '❌ Not set'}`);
console.log(`TWILIO_SID:          ${process.env.TWILIO_SID || '❌ Not set'}`);
console.log(`TWILIO_AUTH_TOKEN:   ${process.env.TWILIO_AUTH_TOKEN ? '✓ Set' : '❌ Not set'}`);
console.log(`TWILIO_PHONE_NUMBER: ${process.env.TWILIO_PHONE_NUMBER || '❌ Not set'}`);
console.log(`HF_API_TOKEN:        ${process.env.HF_API_TOKEN ? '✓ Set' : '❌ Not set'}`);

console.log('\n=== Webhook Configuration ===');
console.log(`Local Endpoint:  http://localhost:${process.env.PORT || 5000}/api/webhook`);
console.log(`Twilio Number:   ${process.env.TWILIO_PHONE_NUMBER}`);

console.log('\n=== Next Steps ===');
console.log('1. Start MongoDB (if not running)');
console.log('2. Start backend server: npm start');
console.log('3. In another terminal, run: node test-webhook.js');
console.log('4. For real WhatsApp testing:');
console.log('   - Install ngrok: npm install -g ngrok');
console.log('   - Run: ngrok http 5000');
console.log('   - Configure Twilio webhook with ngrok URL');

console.log('\n=== Quick Test ===');
console.log('To create a test customer without webhook:');
console.log('   node create-test-customer.js');

console.log('\n');
