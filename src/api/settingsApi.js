import axios from 'axios';

const BASE_URL = 'http://localhost:3000/api/settings';


export const saveSettings = async (settings) => {
    try {
      localStorage.setItem('focusSettings', JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };
  
  export const getSettings = async () => {
    try {
      const data = localStorage.getItem('focusSettings');
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error fetching settings:', error);
      return null;
    }
  };
  