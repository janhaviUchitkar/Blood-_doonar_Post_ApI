const mongoose = require('mongoose');

const donorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  weight: { type: Number, required: true },
  bloodGroup: { type: String, required: true },
  address: { type: String, required: true },
  mobileNo: { type: String, required: true },
  whatsappNo: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Donor', donorSchema);
