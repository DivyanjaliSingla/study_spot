const express = require('express');
const router = express.Router();
const { enrollInCourse, getEnrolledCourses } = require("../controllers/enrollmentController");

router.post('/enroll', enrollInCourse);

// GET enrolled courses by user email
router.get('/enrollments/:userEmail', getEnrolledCourses);


module.exports = router;
