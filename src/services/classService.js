import axios from 'axios';

export const getClasses = () => axios.get('http://localhost:3000/api/classes').then(res => res.data);
export const getEnrolledCourses = (email) => axios.get(`http://localhost:3000/api/enrollments/${email}`).then(res => res.data);
export const enrollInClass = (data) => axios.post('http://localhost:3000/api/enrollments', data);
