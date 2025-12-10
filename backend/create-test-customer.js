require('dotenv').config();
const mongoose = require('mongoose');
const Customer = require('./models/Customer');
const Message = require('./models/Message');

async function createTestCustomer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB\n');

    // Create a test customer
    const testCustomer = new Customer({
      phoneNumber: '+1234567890',
      name: 'Test Customer',
      lastMessage: new Date()
    });
    await testCustomer.save();
    console.log('✓ Created test customer:', testCustomer.phoneNumber);

    // Create some test messages
    const messages = [
      { customerId: testCustomer._id, content: 'Hello!', fromBot: false },
      { customerId: testCustomer._id, content: 'Hello! How can I help you today?', fromBot: true },
      { customerId: testCustomer._id, content: 'I need help with my order', fromBot: false },
      { customerId: testCustomer._id, content: 'I can help you with that. What is your order number?', fromBot: true }
    ];

    for (const msgData of messages) {
      const msg = new Message(msgData);
      await msg.save();
    }
    console.log(`✓ Created ${messages.length} test messages`);

    console.log('\n✓ Test data created successfully!');
    console.log('Refresh your dashboard to see the test customer.');

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await mongoose.connection.close();
  }
}

createTestCustomer();
