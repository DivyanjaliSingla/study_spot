import React, { createContext, useState, useContext, useEffect } from 'react';
import { getSettings, saveSettings } from '../api/settingsApi'; 

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    focusTime: 25,
    shortBreakTime: 5,
    longBreakTime: 10,
    intervals: 4,
    theme: 'calm-blue',
    sound: 'bell',
    motivationMessage: '',
    animation: 'confetti',
    backgroundSound: 'none',
    textColor: '#000000',
    backgroundColor: '#ffffff',
    buttonColor: '#4CAF50',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSettings() {
      try {
        const data = await getSettings();
        if (data) {
          setSettings({
            focusTime: data.focusTime || 25,
            shortBreakTime: data.shortBreakTime || 5,
            longBreakTime: data.longBreakTime || 10,
            intervals: data.intervals || 4,
            theme: data.theme || 'calm-blue',
            sound: data.sound || 'bell',
            motivationMessage: data.motivationMessage || '',
            animation: data.animation || 'confetti',
            backgroundSound: data.backgroundSound || 'none',
            textColor: data.textColor || '#000000',
            backgroundColor: data.backgroundColor || '#ffffff',
            buttonColor: data.buttonColor || '#4CAF50',
          });
        }
      } catch (error) {
        console.error('Failed to load settings', error);
      } finally {
        setLoading(false);
      }
    }
    fetchSettings();
  }, []);

  const saveUserSettings = async (newSettings) => {
    try {
      await saveSettings(newSettings);
      setSettings(newSettings); 
    } catch (error) {
      console.error('Failed to save settings', error);
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, saveUserSettings, loading }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  return useContext(SettingsContext);
};
