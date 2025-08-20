const mongoose = require('mongoose');

const QuizSchema = new mongoose.Schema({
  filename: String,
  questions: [String],
});

module.exports = mongoose.model('Quiz', QuizSchema);
