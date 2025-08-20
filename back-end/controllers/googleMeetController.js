// const { google } = require('googleapis');
// const { OAuth2Client } = require('google-auth-library');
// const { CLIENT_ID, CLIENT_SECRET, REDIRECT_URI } = process.env;

// const oauth2Client = new OAuth2Client(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);

// const getAuthUrl = () => {
//     const authUrl = oauth2Client.generateAuthUrl({
//         access_type: 'offline',
//         scope: ['https://www.googleapis.com/auth/calendar'],
//     });
//     return authUrl;
// };

// const getAccessToken = async (code) => {
//     const { tokens } = await oauth2Client.getToken(code);
//     oauth2Client.setCredentials(tokens);
//     return tokens;
// };

// const createMeetEvent = async (auth) => {
//     const calendar = google.calendar({ version: 'v3', auth });
//     const event = {
//         summary: 'My Google Meet Meeting',
//         location: 'Online',
//         description: 'A meeting via Google Meet',
//         start: {
//             dateTime: '2025-06-01T09:00:00-07:00',
//             timeZone: 'America/Los_Angeles',
//         },
//         end: {
//             dateTime: '2025-06-01T10:00:00-07:00',
//             timeZone: 'America/Los_Angeles',
//         },
//         conferenceData: {
//             createRequest: {
//                 requestId: 'random-string-123',
//                 conferenceSolutionKey: {
//                     type: 'hangoutsMeet',
//                 },
//             },
//         },
//     };

//     try {
//         const response = await calendar.events.insert({
//             calendarId: 'primary',
//             resource: event,
//             conferenceDataVersion: 1,
//         });
//         return response.data.hangoutLink; // The Google Meet link
//     } catch (error) {
//         console.error('Error creating event:', error);
//     }
// };

// module.exports = { getAuthUrl, getAccessToken, createMeetEvent };
