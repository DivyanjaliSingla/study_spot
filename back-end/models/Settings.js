const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  focusTime: { type: Number, default: 25 },
  shortBreakTime: { type: Number, default: 5 },
  longBreakTime: { type: Number, default: 10 },
  intervals: { type: Number, default: 4 },
  theme: { type: String, default: 'calm-blue' },
  sound: { type: String, default: 'bell' },
  motivationMessage: { type: String, default: '' },
  animation: { type: String, default: 'confetti' },
  backgroundSound: { type: String, default: 'none' }
});

module.exports = mongoose.model('Settings', settingsSchema);
