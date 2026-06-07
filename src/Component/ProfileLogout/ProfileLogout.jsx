import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProfileLogout.css';

const ProfileLogout = ({ email, onLogout, onCancel, theme = 'dark' }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Call the onLogout prop if provided
    if (onLogout) {
      onLogout();
    }
    // Navigate to login page
    navigate('/login');
  };

  return (
    <div className={`logout-modal ${theme}`}>
      <div className="logout-content">
        <h2>Are you sure you want to log out?</h2>
        <p>Log out of ChatGPT as<br />{email}?</p>
        
        <button className="logout-button" onClick={handleLogout}>
          Log out
        </button>
        <button className="cancel-button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ProfileLogout;
