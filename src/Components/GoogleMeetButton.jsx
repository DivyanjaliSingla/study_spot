import React, { useState } from 'react';
import { createMeet } from '../services/api';

const GoogleMeetButton = () => {
    const [meetLink, setMeetLink] = useState('');

    const handleCreateMeeting = async () => {
        try {
            const response = await createMeet(); 
            setMeetLink(response.meetLink); 
        } catch (error) {
            console.error('Error creating meeting:', error);
        }
    };

    return (
        <div>
            <button onClick={handleCreateMeeting}>Create Google Meet</button>
            {meetLink && <a href={meetLink} target="_blank" rel="noopener noreferrer">Join Meeting</a>}
        </div>
    );
};

export default GoogleMeetButton;
