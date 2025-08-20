import axios from 'axios';

const apiUrl = 'http://localhost:3000/api'; 

export const getClasses = async () => {
  try {
    const response = await axios.get(`${apiUrl}/classes`); 
    return response.data; 
  } catch (error) {
    console.error("Error fetching classes:", error);
    throw error;
  }
};


export const enrollInClass = async (courseId, userEmail, courseTitle, meetingLink) => {
  try {
    const response = await axios.post(`${apiUrl}/enrollments`, { 
      courseId, 
      userEmail, 
      courseTitle, 
      meetingLink 
    });
    return response.data; 
  } catch (error) {
    console.error('Error enrolling in class:', error.response ? error.response.data : error.message);
    throw error; 
  }
};

export const getEnrolledCourses = async (userEmail) => {
  try {
    const response = await axios.get(`${apiUrl}/enrollments/${userEmail}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching enrolled courses:', error);
    throw error;
  }
};

