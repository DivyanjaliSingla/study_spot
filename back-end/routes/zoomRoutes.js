const express = require('express');
const { getSignature } = require('../controllers/zoomController');

const router = express.Router();

router.get('/signature', getSignature);

module.exports = router;
