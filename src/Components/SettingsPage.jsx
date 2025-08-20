import React, { useState, useEffect } from 'react';
import { saveSettings, getSettings } from '../api/settingsApi';
import { useNavigate } from 'react-router-dom';
import './SettingsPage.css';

const SettingsPage = () => {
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

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchSettings() {
      try {
        const data = await getSettings();
        if (data) {
          setSettings(prev => ({
            ...prev,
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
          }));
        }
      } catch (error) {
        console.error('Failed to load settings', error);
      }
    }
    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      await saveSettings(settings);
      alert('Settings saved successfully!');
      navigate('/focus'); 
    } catch (error) {
      alert('Failed to save settings.');
    }
  };

  const pageStyles = {
    color: settings.textColor,
    backgroundColor: settings.backgroundColor, 
  };

  const buttonStyles = {
    backgroundColor: settings.buttonColor, 
  };

  return (
    <div className="settings-page" style={pageStyles}>
      <h1>Customize Your Focus Experience</h1>
      <div className="settings-form">
        <label>Focus Time (minutes):</label>
        <input
          type="number"
          name="focusTime"
          value={settings.focusTime}
          onChange={handleChange}
          min="1"
        />

        <label>Short Break Time (minutes):</label>
        <input
          type="number"
          name="shortBreakTime"
          value={settings.shortBreakTime}
          onChange={handleChange}
          min="1"
        />

        <label>Long Break Time (minutes):</label>
        <input
          type="number"
          name="longBreakTime"
          value={settings.longBreakTime}
          onChange={handleChange}
          min="1"
        />

        <label>Number of Intervals:</label>
        <input
          type="number"
          name="intervals"
          value={settings.intervals}
          onChange={handleChange}
          min="1"
        />

        <label>Theme:</label>
        <select name="theme" value={settings.theme} onChange={handleChange}>
          <option value="calm-blue">Calm Blue</option>
          <option value="energetic-red">Energetic Red</option>
          <option value="night-mode">Night Mode</option>
        </select>

        <label>Sound:</label>
        <select name="sound" value={settings.sound} onChange={handleChange}>
          <option value="bell">Bell</option>
          <option value="gong">Gong</option>
          <option value="chime">Chime</option>
          <option value="mute">Mute</option>
        </select>

        <label>Motivational Message:</label>
        <input
          type="text"
          name="motivationMessage"
          value={settings.motivationMessage}
          onChange={handleChange}
        />

        <label>Animation:</label>
        <select name="animation" value={settings.animation} onChange={handleChange}>
          <option value="confetti">Confetti</option>
          <option value="fireworks">Fireworks</option>
          <option value="plant">Growing Plant</option>
          <option value="none">None</option>
        </select>

        <label>Background Sound:</label>
        <select name="backgroundSound" value={settings.backgroundSound} onChange={handleChange}>
          <option value="none">None</option>
          <option value="rain">Rain</option>
          <option value="waves">Ocean Waves</option>
          <option value="cafe">Cafe Noise</option>
        </select>

        <label>Text Color:</label>
        <input
          type="color"
          name="textColor"
          value={settings.textColor}
          onChange={handleChange}
        />

        <label>Background Color:</label>
        <input
          type="color"
          name="backgroundColor"
          value={settings.backgroundColor}
          onChange={handleChange}
        />

        <label>Button Color:</label>
        <input
          type="color"
          name="buttonColor"
          value={settings.buttonColor}
          onChange={handleChange}
        />

        <div className="buttons">
          <button className="save-btn" onClick={handleSave} style={buttonStyles}>
            Save Settings
          </button>
          <button className="back-btn" onClick={() => navigate('/focus')}>
            Back to Focus Mode
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
