import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';

export default function SuccessPage() {
  const [params] = useSearchParams();

  useEffect(() => {
    const courseId = params.get('courseId');
    const userEmail = params.get('userEmail');
    const courseTitle = "Unknown"; // optional enhancement: pass it
    const meetingLink = "https://zoom.us"; // optional enhancement: pass it

    axios.post('http://localhost:3000/api/enrollments', {
      userEmail,
      courseId,
      courseTitle,
      meetingLink,
    }).then(() => {
      alert('Enrollment successful!');
    });
  }, []);

  return <h2>Payment successful! You’re enrolled.</h2>;
}
