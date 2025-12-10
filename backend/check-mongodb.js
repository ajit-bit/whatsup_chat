require('dotenv').config();
const mongoose = require('mongoose');

async function checkMongoDB() {
  console.log('\n╔════════════════════════════════════════════╗');
  console.log('║        MongoDB Connection Check            ║');
  console.log('╚════════════════════════════════════════════╝\n');
  
  console.log('MongoDB URI:', process.env.MONGO_URI);
  console.log('\nAttempting to connect...\n');
  
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });
    
    console.log('✅ MongoDB is connected successfully!\n');
    
    // Check collections
    const Customer = require('./models/Customer');
    const Message = require('./models/Message');
    
    const customerCount = await Customer.countDocuments();
    const messageCount = await Message.countDocuments();
    
    console.log('Database Statistics:');
    console.log(`  Customers: ${customerCount}`);
    console.log(`  Messages: ${messageCount}\n`);
    
    if (customerCount === 0) {
      console.log('⚠️  No customers found in database');
      console.log('   This is why your dashboard is empty!\n');
      console.log('   Customers will be created when WhatsApp messages arrive.\n');
    } else {
      console.log('✓ Customers exist in database');
      console.log('  They should appear in your dashboard.\n');
    }
    
    await mongoose.connection.close();
    
  } catch (err) {
    console.log('❌ MongoDB connection FAILED!\n');
    console.log('Error:', err.message);
    console.log('\nPossible issues:');
    console.log('1. MongoDB is not running');
    console.log('2. MongoDB is not installed');
    console.log('3. Connection string is incorrect\n');
    console.log('Solutions:');
    console.log('- Windows: Check if MongoDB service is running');
    console.log('- Start MongoDB: net start MongoDB');
    console.log('- Or install MongoDB from: https://www.mongodb.com/try/download/community\n');
  }
}

checkMongoDB();
