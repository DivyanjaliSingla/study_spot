import axios from 'axios';

const ZOOM_BASE = 'http://localhost:3000/api/zoom';

export async function getZoomSignature(meetingNumber, role) {
  const res = await axios.get(`${ZOOM_BASE}/signature`, {
    params: { meetingNumber, role }
  });
  return res.data.signature;
}
