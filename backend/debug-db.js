require('dotenv').config();
const mongoose = require('mongoose');
const Customer = require('./models/Customer');
const Message = require('./models/Message');

async function debugDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB\n');

    // Check customers
    const customers = await Customer.find();
    console.log(`Total Customers: ${customers.length}`);
    if (customers.length > 0) {
      console.log('Customers:', customers);
    }
    console.log('\n---\n');

    // Check messages
    const messages = await Message.find();
    console.log(`Total Messages: ${messages.length}`);
    
    // Group messages by customerId
    const messagesByCustomer = {};
    messages.forEach(msg => {
      const custId = msg.customerId?.toString() || 'null';
      if (!messagesByCustomer[custId]) {
        messagesByCustomer[custId] = [];
      }
      messagesByCustomer[custId].push(msg);
    });

    console.log('\nMessages grouped by customerId:');
    for (const [custId, msgs] of Object.entries(messagesByCustomer)) {
      console.log(`\nCustomer ID: ${custId} (${msgs.length} messages)`);
      
      // Check if customer exists
      if (custId !== 'null') {
        const customerExists = await Customer.findById(custId);
        console.log(`Customer exists in DB: ${!!customerExists}`);
        if (!customerExists) {
          console.log('⚠️  WARNING: Messages exist for non-existent customer!');
        }
      }
    }

    console.log('\n---\n');
    console.log('Would you like to:');
    console.log('1. Create customers from orphaned messages');
    console.log('2. Clear all data and start fresh');
    console.log('\nRun: node fix-db.js [option]');

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await mongoose.connection.close();
  }
}

debugDatabase();
