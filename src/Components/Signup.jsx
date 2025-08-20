import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AuthForm.css';
import { FaEye, FaEyeSlash, FaGoogle, FaFacebookF } from 'react-icons/fa';


function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    gender: ''
  });

  const [errorPopup, setErrorPopup] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorPopup('');

    if (formData.password !== formData.confirmPassword) {
      setErrorPopup("Passwords do not match.");
      return;
    }

    try {
      const res = await axios.post('http://localhost:3000/api/auth/signup', formData);
      if (res.status === 200 || res.status === 201) {
        navigate('/home');
      }
    } catch (err) {
      setErrorPopup(err.response?.data?.message || 'Signup failed. Please try again.');
    }
  };

  return (
    <>
      {errorPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <p>{errorPopup}</p>
            <button onClick={() => setErrorPopup('')}>OK</button>
          </div>
        </div>
      )}

      <div className="card-wrapper">
        <div className="card">
          <div className="card-image">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX59fui7bcyTk3SDoMbbTRFIt9cRBDbuR8EA&s"
              alt="Study Illustration"
            />
          </div>
          <div className="card-form">
            <h2>Create Account</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              <div className="form-row">
                <div className="form-group">
                  <label>Are you a:</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                  >
                    <option value="student">Student</option>
                    <option value="teacher">Teacher</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Gender:</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <button type="submit">Signup</button>
            </form>
            <p className="redirect-text">
              Already have an account? <a href="/login">Login</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;