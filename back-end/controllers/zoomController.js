// controllers/zoomController.js
const { generateZoomSignature } = require('../zoomAuth');

exports.getSignature = (req, res) => {
  const { meetingNumber, role } = req.query;
  if (!meetingNumber || typeof role === 'undefined') {
    return res.status(400).json({ message: 'meetingNumber and role are required' });
  }

  try {
    const signature = generateZoomSignature(meetingNumber, role);
    return res.json({ signature });
  } catch (err) {
    console.error('Error generating signature:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
