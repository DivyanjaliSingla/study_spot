const express = require('express');
const { getAuthUrl, getAccessToken, createMeetEvent } = require('../controllers/googleMeetController');

const router = express.Router();

router.get('/auth', (req, res) => {
    const authUrl = getAuthUrl();
    res.json({ authUrl });
});

router.get('/callback', async (req, res) => {
    const { code } = req.query;
    const tokens = await getAccessToken(code);
    res.json(tokens);
});

router.post('/create-meet', async (req, res) => {
    const { accessToken } = req.body; 
    const auth = new google.auth.OAuth2();
    auth.setCredentials({ access_token: accessToken });
    const meetLink = await createMeetEvent(auth);
    res.json({ meetLink });
});

module.exports = router;
