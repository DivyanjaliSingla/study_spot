const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  title: String,
  description: String,
  meetingTime: Date,
  meetingLink: String,
  price: Number, // price in cents
});

module.exports = mongoose.model('Class', classSchema);
