const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
  userEmail: String,
  courseId: mongoose.Schema.Types.ObjectId,
  courseTitle: String,
  meetingLink: String,
  paid: { type: Boolean, default: false },
});

module.exports = mongoose.model('Enrollment', enrollmentSchema);
