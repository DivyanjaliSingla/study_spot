import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSettings } from '../api/settingsApi';
import './FocusModePage.css';

const FocusModePage = () => {
  const navigate = useNavigate();

  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [customTime, setCustomTime] = useState(25);
  const [userSettings, setUserSettings] = useState(null);

  const [backgroundColor, setBackgroundColor] = useState(localStorage.getItem('backgroundColor') || '#ffffff');
  const [containerBackgroundColor, setContainerBackgroundColor] = useState(localStorage.getItem('containerBackgroundColor') || '#f0f0f0');
  const [textColor, setTextColor] = useState(localStorage.getItem('textColor') || '#000000');
  const [buttonColor, setButtonColor] = useState(localStorage.getItem('buttonColor') || '#4CAF50');

  useEffect(() => {
    async function fetchUserSettings() {
      try {
        const settings = await getSettings(); 
        if (settings) {
          setUserSettings(settings);
          setCustomTime(settings.focusTime || 25);
          setMinutes(settings.focusTime || 25);
        }
      } catch (error) {
        console.error('Failed to load user settings:', error);
      }
    }

    fetchUserSettings();
  }, []);

  useEffect(() => {
    let interval;

    if (isActive) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            if (isBreak) {
              clearInterval(interval);
            } else {
              const breakTime = userSettings?.shortBreakTime || 5;
              setIsBreak(true);
              setMinutes(breakTime);
            }
            setSeconds(0);
          } else {
            setMinutes((prev) => prev - 1);
            setSeconds(59);
          }
        } else {
          setSeconds((prev) => prev - 1);
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, minutes, seconds, isBreak, customTime, userSettings]);

  const toggleTimer = () => {
    setIsActive((prev) => !prev);
  };

  const resetTimer = () => {
    setIsActive(false);
    setMinutes(customTime);
    setSeconds(0);
    setIsBreak(false);
  };

  const handleCustomTimeChange = (e) => {
    const value = e.target.value;
    setCustomTime(value);
    setMinutes(value);
    setSeconds(0);
  };

  const formatTime = (minutes, seconds) => {
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const goToSettings = () => {
    navigate('/settings');
  };

  const saveToLocalStorage = (key, value) => {
    localStorage.setItem(key, value);
  };

  return (
    <div
      className="focus-mode-page"
      style={{
        backgroundColor: backgroundColor, 
        minHeight: '100vh', 
      }}
    >
      <div className="settings-icon" onClick={goToSettings}>
        ⚙️
      </div>

      <div
        className="container text-center"
        style={{
          backgroundColor: containerBackgroundColor, 
          color: textColor,
        }}
      >
        {!userSettings ? (
          <p>Loading your settings...</p>
        ) : (
          <>
            <h1>{isBreak ? 'Break Time' : 'Focus Time'}</h1>
            <h2>{formatTime(minutes, seconds)}</h2>

            {!isActive && !isBreak && (
              <div className="custom-time-input">
                <label>Set Focus Time (minutes): </label>
                <input
                  type="number"
                  value={customTime}
                  onChange={handleCustomTimeChange}
                  min="1"
                  style={{
                    backgroundColor: containerBackgroundColor,
                    color: textColor,
                    border: `1px solid ${textColor}`,
                  }}
                />
              </div>
            )}

            <div className="button-container">
              <button
                className="start-btn"
                style={{
                  backgroundColor: buttonColor,
                  color: textColor,
                  border: `1px solid ${textColor}`,
                }}
                onClick={toggleTimer}
              >
                {isActive ? 'Pause' : 'Start'}
              </button>
              <button
                className="reset-btn"
                style={{
                  backgroundColor: buttonColor,
                  color: textColor,
                  border: `1px solid ${textColor}`,
                }}
                onClick={resetTimer}
              >
                Reset
              </button>
            </div>

            {/* Color Pickers */}
            <div className="color-picker">
              <h3>Customize Your Focus Mode </h3>

              <div className="color-input">
                <label>Outer Background Color: </label>
                <input
                  type="color"
                  value={backgroundColor}
                  onChange={(e) => {
                    const newColor = e.target.value;
                    setBackgroundColor(newColor);
                    saveToLocalStorage('backgroundColor', newColor); 
                  }}
                />
              </div>

              <div className="color-input">
                <label>Inner Container Background Color: </label>
                <input
                  type="color"
                  value={containerBackgroundColor}
                  onChange={(e) => {
                    const newColor = e.target.value;
                    setContainerBackgroundColor(newColor);
                    saveToLocalStorage('containerBackgroundColor', newColor);
                  }}
                />
              </div>

              <div className="color-input">
                <label>Text Color: </label>
                <input
                  type="color"
                  value={textColor}
                  onChange={(e) => {
                    const newColor = e.target.value;
                    setTextColor(newColor);
                    saveToLocalStorage('textColor', newColor); 
                  }}
                />
              </div>

              <div className="color-input">
                <label>Button Color: </label>
                <input
                  type="color"
                  value={buttonColor}
                  onChange={(e) => {
                    const newColor = e.target.value;
                    setButtonColor(newColor);
                    saveToLocalStorage('buttonColor', newColor); 
                  }}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FocusModePage;
