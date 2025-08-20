const express = require('express');
const router = express.Router();
const { getAllClasses,getClassById } = require('../controllers/classController');

router.get('/', getAllClasses);
router.get("/:id", getClassById);
module.exports = router;
