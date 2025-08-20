const express = require('express');
const router = express.Router();

const courses = require('../data/reactCourseData.json'); 

router.get('/courses', (req, res) => {
  res.json(courses);  
});

module.exports = router;