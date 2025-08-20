const mongoose = require('mongoose');
const Enrollment = require('../models/enrollment');

// POST /api/enrollments
const enrollInCourse = async (req, res) => {
  const { userEmail, courseId, courseTitle, meetingLink, paid = false } = req.body;

  try {
    // Validate courseId
    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({ message: 'Invalid courseId provided' });
    }

    // Check if already enrolled
    const alreadyEnrolled = await Enrollment.findOne({ userEmail, courseId });
    if (alreadyEnrolled) {
      return res.status(409).json({ message: 'Already enrolled in this course' });
    }

    // Create enrollment
    const enrollment = new Enrollment({
      userEmail,
      courseId,
      courseTitle,
      meetingLink,
      paid, // should be true after Stripe payment
    });

    await enrollment.save();

    res.status(201).json({ message: 'Successfully enrolled', enrollment });
  } catch (error) {
    console.error('Enrollment error:', error);
    res.status(500).json({ message: 'Error enrolling in course' });
  }
};

// GET /api/enrollments/:userEmail
const getEnrolledCourses = async (req, res) => {
  const { userEmail } = req.params;

  try {
    const enrolledCourses = await Enrollment.find({ userEmail, paid: true });
    res.status(200).json(enrolledCourses);
  } catch (error) {
    console.error('Fetch enrollments error:', error);
    res.status(500).json({ message: 'Error fetching enrolled courses' });
  }
};

module.exports = { enrollInCourse, getEnrolledCourses };
