import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Setting.css';
import { FaCog, FaBell, FaUser, FaMicrophone, FaDatabase, FaIdCard, FaPuzzlePiece, FaShieldAlt, FaTimes } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';

function Setting() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('general');
  const [settings, setSettings] = useState({
    theme: theme,
    showCode: true,
    showSuggestions: true,
    language: 'auto-detect',
    voice: 'juniper',
    notifications: {
      responses: 'push',
      tasks: 'push,email'
    },
    memory: {
      referenceMemories: true
    }
  });

  // Sync settings theme with global theme
  useEffect(() => {
    setSettings(prev => ({
      ...prev,
      theme: theme
    }));
  }, [theme]);

  const handleClose = () => {
    navigate(-1);
  };

  const updateSetting = (section, key, value) => {
    if (section === 'theme') {
      setTheme(value);
    }
    
    setSettings(prev => ({
      ...prev,
      [section]: typeof prev[section] === 'object'
        ? { ...prev[section], [key]: value }
        : value
    }));
  };

  const sections = [
    { id: 'general', icon: <FaCog />, label: 'General' },
    { id: 'notifications', icon: <FaBell />, label: 'Notifications' },
    { id: 'personalization', icon: <FaUser />, label: 'Personalization' },
    { id: 'speech', icon: <FaMicrophone />, label: 'Speech' },
    { id: 'data', icon: <FaDatabase />, label: 'Data controls' },
    { id: 'builder', icon: <FaIdCard />, label: 'Builder profile' },
    { id: 'connected', icon: <FaPuzzlePiece />, label: 'Connected apps' },
    { id: 'security', icon: <FaShieldAlt />, label: 'Security' }
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'general':
        return (
          <div className="setting-section">
            <div className="setting-row">
              <div>Theme</div>
              <div className="select-dropdown-wrapper">
                <select 
                  className="select-dropdown theme-select"
                  value={settings.theme}
                  onChange={(e) => updateSetting('theme', null, e.target.value)}
                  aria-label="Theme Selection"
                >
                  <option value="dark">Dark Theme</option>
                  <option value="light">Light Theme</option>
                </select>
              </div>
            </div>
            <div className="setting-row">
              <div>Always show code when using data analyst</div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={settings.showCode}
                  onChange={(e) => updateSetting('showCode', null, e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <div className="setting-row">
              <div>Show follow up suggestions in chats</div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={settings.showSuggestions}
                  onChange={(e) => updateSetting('showSuggestions', null, e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <div className="setting-row">
              <div>Language</div>
              <div className="select-dropdown-wrapper">
                <select 
                  className="select-dropdown"
                  value={settings.language}
                  onChange={(e) => updateSetting('language', null, e.target.value)}
                >
                  <option value="auto-detect">Auto-detect</option>
                  <option value="english">English</option>
                  <option value="spanish">Spanish</option>
                </select>
              </div>
            </div>
          </div>
        );
      
      case 'notifications':
        return (
          <div className="setting-section">
            <div className="setting-row">
              <div>Responses</div>
              <div className="select-dropdown-wrapper">
                <select 
                  className="select-dropdown"
                  value={settings.notifications.responses}
                  onChange={(e) => updateSetting('notifications', 'responses', e.target.value)}
                >
                  <option value="push">Push</option>
                  <option value="email">Email</option>
                  <option value="none">None</option>
                </select>
              </div>
            </div>
            <div className="setting-row">
              <div>Tasks</div>
              <div className="select-dropdown-wrapper">
                <select 
                  className="select-dropdown"
                  value={settings.notifications.tasks}
                  onChange={(e) => updateSetting('notifications', 'tasks', e.target.value)}
                >
                  <option value="push,email">Push, Email</option>
                  <option value="push">Push only</option>
                  <option value="email">Email only</option>
                  <option value="none">None</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 'speech':
        return (
          <div className="setting-section">
            <div className="setting-row">
              <div>Voice</div>
              <div className="select-dropdown-wrapper">
                <select 
                  className="select-dropdown"
                  value={settings.voice}
                  onChange={(e) => updateSetting('voice', null, e.target.value)}
                >
                  <option value="juniper">Juniper</option>
                  <option value="sky">Sky</option>
                  <option value="nova">Nova</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="setting-section">
            <div className="setting-row">
              <div>Multi-factor authentication</div>
              <button className="button secondary">Enable</button>
            </div>
            <div className="setting-row">
              <div>Log out of all devices</div>
              <button className="button secondary">Log out all</button>
            </div>
          </div>
        );

      case 'data':
        return (
          <div className="setting-section">
            <div className="setting-row">
              <div>Reference saved memories</div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={settings.memory.referenceMemories}
                  onChange={(e) => updateSetting('memory', 'referenceMemories', e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <div className="setting-row">
              <div>Export data</div>
              <button className="button secondary">Export</button>
            </div>
            <div className="setting-row">
              <div>Delete account</div>
              <button className="button danger">Delete</button>
            </div>
          </div>
        );

      default:
        return (
          <div className="setting-section">
            <p>This section is under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="settings-overlay">
      <div className="settings-container">
        <div className="settings-header">
          <h1>Settings</h1>
          <button className="close-button" onClick={handleClose}>
            <FaTimes />
          </button>
        </div>
        <div className="settings-content">
          <div className="settings-sidebar">
            {sections.map(section => (
              <div
                key={section.id}
                className={`sidebar-item ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => setActiveSection(section.id)}
              >
                {section.icon}
                <span>{section.label}</span>
              </div>
            ))}
          </div>
          <div className="setting-section">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Setting;