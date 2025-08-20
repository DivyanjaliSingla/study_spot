import axios from 'axios';

export const createMeet = async () => {
    const response = await axios.post('http://localhost:3000/api/create-meet', {
        accessToken: localStorage.getItem('accessToken') 
    });
    return response.data;
};
