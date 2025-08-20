const express = require('express');
const router = express.Router();

let settings = {
  focusTime: 25,
  shortBreakTime: 5,
  longBreakTime: 10,
  intervals: 4,
  theme: 'calm-blue',
  sound: 'bell',
  motivationMessage: '',
  animation: 'confetti',
  backgroundSound: 'none',
};

router.get('/:userId', (req, res) => {
  const userId = req.params.userId;
  console.log('Fetching settings for user:', userId);
  
  res.json(settings);
});

router.post('/', (req, res) => {
  const { userId, ...newSettings } = req.body;
  console.log('Saving settings for user:', userId);
  
  settings = { ...settings, ...newSettings };

  res.status(200).json({ message: 'Settings saved successfully!' });
});

module.exports = router;
