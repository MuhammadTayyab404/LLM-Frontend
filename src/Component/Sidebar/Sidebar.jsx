import React, { useState } from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
  Menu,
  MenuItem,
  IconButton,
  TextField,
  InputAdornment,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import ChatIcon from '@mui/icons-material/Chat';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import './Sidebar.css';

const Sidebar = ({ onClose }) => {
  const [chats, setChats] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: 'New Chat'
    };
    setChats([newChat, ...chats]);
  };

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
    // Filter chats based on search query
    // You can implement the filtering logic here
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  const handleMenuOpen = (event, chat) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    setSelectedChat(chat);
  };

  const handleMenuClose = (event) => {
    if (event) {
      event.stopPropagation();
    }
    setAnchorEl(null);
    setSelectedChat(null);
  };

  const handleDeleteChat = (event) => {
    event.stopPropagation();
    if (selectedChat) {
      setChats(chats.filter(chat => chat.id !== selectedChat.id));
    }
    handleMenuClose();
  };

  return (
    <Box className="sidebar-container">
      <IconButton 
        className="close-button" 
        onClick={onClose} 
        aria-label="Close sidebar"
        size="small"
      >
        <CloseIcon />
      </IconButton>

      <div className="sidebar-content">
        <TextField
          className="search-input"
          placeholder="Search chats..."
          value={searchQuery}
          onChange={handleSearch}
          fullWidth
          variant="outlined"
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon className="search-icon" />
              </InputAdornment>
            ),
            endAdornment: searchQuery && (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  onClick={handleClearSearch}
                  className="clear-search-button"
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Button
          className="new-chat-button"
          startIcon={<AddIcon />}
          onClick={handleNewChat}
          fullWidth
        >
          New chat
        </Button>

        <List className="chats-list">
          {chats.map((chat) => (
            <ListItem key={chat.id} className="chat-list-item">
              <ListItemIcon>
                <ChatIcon />
              </ListItemIcon>
              <ListItemText primary={chat.title} />
              <IconButton
                className="more-options-button"
                onClick={(e) => handleMenuOpen(e, chat)}
                size="small"
              >
                <MoreVertIcon fontSize="small" />
              </IconButton>
            </ListItem>
          ))}
        </List>
      </div>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        onClick={handleMenuClose}
        PaperProps={{
          className: "chat-menu"
        }}
      >
        <MenuItem onClick={handleDeleteChat} className="delete-menu-item">
          <DeleteIcon fontSize="small" />
          <span>Delete chat</span>
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default Sidebar;