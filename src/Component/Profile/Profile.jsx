import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSettings, FiHelpCircle, FiLogOut, FiUpload } from 'react-icons/fi';
import { BiCustomize } from 'react-icons/bi';
import { MdKeyboardAlt } from 'react-icons/md';
import { BsFileText } from 'react-icons/bs';
import ProfileLogout from '../ProfileLogout/ProfileLogout';
import {
  ProfileContainer,
  Avatar,
  DropdownCard,
  UserEmail,
  MenuItem,
  Divider
} from './Profile.styles';

const Profile = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleSettingsClick = () => {
    setIsOpen(false); // Close the dropdown
    navigate('/setting'); // Navigate to settings page
  };

  const handleLogoutClick = () => {
    setIsOpen(false); // Close the dropdown
    setShowLogoutModal(true); // Show logout modal
  };

  const handleLogoutConfirm = () => {
    setShowLogoutModal(false);
    navigate('/login'); // Navigate to login page
  };

  const handleLogoutCancel = () => {
    setShowLogoutModal(false);
  };

  return (
    <ProfileContainer ref={dropdownRef}>
      <Avatar onClick={toggleDropdown}>A</Avatar>
      {isOpen && (
        <DropdownCard>
          <UserEmail>alimustafakhan121@gmail.com</UserEmail>
          <MenuItem>
            <FiUpload />
            Upgrade Plan
          </MenuItem>
          <MenuItem>
            <BiCustomize />
            Customize ChatGPT
          </MenuItem>
          <MenuItem onClick={handleSettingsClick}>
            <FiSettings />
            Settings
          </MenuItem>
          <MenuItem>
            <MdKeyboardAlt />
            Keyboard shortcuts
          </MenuItem>
          <Divider />
          <MenuItem>
            <FiHelpCircle />
            Help & FAQ
          </MenuItem>
          <MenuItem>
            <BsFileText />
            Release notes
          </MenuItem>
          <MenuItem>
            <BsFileText />
            Terms & policies
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogoutClick}>
            <FiLogOut />
            Log out
          </MenuItem>
        </DropdownCard>
      )}
      {showLogoutModal && (
        <ProfileLogout
          email="alimustafakhan121@gmail.com"
          onLogout={handleLogoutConfirm}
          onCancel={handleLogoutCancel}
          theme="dark"
        />
      )}
    </ProfileContainer>
  );
};

export default Profile;
