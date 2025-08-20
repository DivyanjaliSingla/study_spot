const crypto = require('crypto');

const SDK_KEY    = process.env.ZOOM_SDK_KEY;     
const SDK_SECRET = process.env.ZOOM_SDK_SECRET;  

function generateZoomSignature(meetingNumber, role) {
  const timestamp = new Date().getTime() - 30000;
  const msg       = Buffer.from(`${SDK_KEY}${meetingNumber}${timestamp}${role}`).toString('base64');
  const hash      = crypto.createHmac('sha256', SDK_SECRET).update(msg).digest('base64');
  return `${SDK_KEY}.${meetingNumber}.${timestamp}.${role}.${hash}`;
}

module.exports = { generateZoomSignature };
