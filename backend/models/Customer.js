const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  phoneNumber: { type: String, required: true, unique: true },
  name: { type: String },
  lastMessage: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);