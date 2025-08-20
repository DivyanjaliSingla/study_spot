const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  userId: String,
  courseId: String,
  moduleId: String,
  title: String,
  content: String,
  timestamp: Number,
  tags: [String],
  pinned: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Note', noteSchema);