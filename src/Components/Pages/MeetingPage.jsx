import { useParams } from 'react-router-dom';

function MeetingPage() {
  const { room } = useParams(); 

  const googleMeetLink = `https://meet.google.com/${room}`;

  return (
    <div>
      <h1>Meeting Room: {room}</h1>
      <p>Click to join the Google Meet room:</p>
      <a href={googleMeetLink} target="_blank" rel="noopener noreferrer">
        Join Google Meet
      </a>
    </div>
  );
}

export default MeetingPage;

