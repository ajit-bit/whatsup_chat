require('dotenv').config();
const mongoose = require('mongoose');
const Customer = require('./models/Customer');
const Message = require('./models/Message');

async function fixDatabase(option) {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB\n');

    if (option === '1') {
      // Create customers from orphaned messages
      console.log('Creating customers from orphaned messages...\n');
      
      const messages = await Message.find();
      const customerIds = new Set();
      
      for (const msg of messages) {
        if (msg.customerId) {
          customerIds.add(msg.customerId.toString());
        }
      }

      let created = 0;
      for (const custId of customerIds) {
        const exists = await Customer.findById(custId);
        if (!exists) {
          // Create a placeholder customer
          const customer = new Customer({
            _id: custId,
            phoneNumber: `+unknown_${custId.slice(-6)}`,
            name: 'Unknown Contact',
            lastMessage: new Date()
          });
          await customer.save();
          created++;
          console.log(`✓ Created customer: ${customer.phoneNumber}`);
        }
      }

      console.log(`\n✓ Created ${created} customers from orphaned messages`);
      
    } else if (option === '2') {
      // Clear all data
      console.log('Clearing all data...\n');
      
      await Customer.deleteMany({});
      await Message.deleteMany({});
      
      console.log('✓ All customers and messages deleted');
      console.log('Database is now clean. Send a WhatsApp message to create new data.');
      
    } else {
      console.log('Invalid option. Use: node fix-db.js [1|2]');
      console.log('1 - Create customers from orphaned messages');
      console.log('2 - Clear all data and start fresh');
    }

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await mongoose.connection.close();
  }
}

const option = process.argv[2];
fixDatabase(option);
