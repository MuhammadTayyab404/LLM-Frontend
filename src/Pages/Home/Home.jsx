import Header from '../../Component/Header/Header'
import './Home.css'
import { useState, useRef, useEffect } from 'react'

function Home() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isFirstMessage, setIsFirstMessage] = useState(true);
  const [showFileMenu, setShowFileMenu] = useState(false);
  const messagesEndRef = useRef(null);
  const imageInputRef = useRef(null);
  const documentInputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const newMessages = [...messages, {
      type: 'user',
      content: inputValue
    }];

    // Add AI response
    newMessages.push({
      type: 'assistant',
      content: "Hello! 😊\nHow can I help you today?",
      actions: ['👍', '👎', '🔊', '🔄', '📋']
    });

    setMessages(newMessages);
    setInputValue('');
    setIsFirstMessage(false);
  };

  const handleFileUpload = (type) => {
    if (type === 'image') {
      imageInputRef.current?.click();
    } else if (type === 'document') {
      documentInputRef.current?.click();
    }
    setShowFileMenu(false);
  };

  const handleFileChange = (event, type) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      setInputValue(`Uploaded ${type}: ${file.name}`);
    }
  };

  return (
    <div className="home">
      <Header />
      <main className={`main-content ${!isFirstMessage ? 'has-messages' : ''}`}>
        {isFirstMessage ? (
          <h1>What can I help with?</h1>
        ) : null}
        
        <div className={`chat-container ${!isFirstMessage ? 'active' : ''}`}>
          {messages.map((message, index) => (
            <div key={index} className={`message ${message.type}`}>
              <div className="message-content">
                {message.content.split('\n').map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>
              {message.actions && (
                <div className="message-actions">
                  {message.actions.map((action, i) => (
                    <button key={i} className="action-button">
                      <span>{action}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="search-wrapper">
          <div className="search-container">
            <form onSubmit={handleSendMessage}>
              <input 
                type="text" 
                placeholder="Ask anything"
                className="search-input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
            </form>
            <div className="search-controls">
              <button className="control-button" onClick={() => setShowFileMenu(!showFileMenu)}>
                <span>+</span>
              </button>
              <button className="control-button">
                <span>🎤</span>
              </button>
              {showFileMenu && (
                <div className="file-menu">
                  <button onClick={() => handleFileUpload('image')}>
                    📷 Upload Picture
                  </button>
                  <button onClick={() => handleFileUpload('document')}>
                    📄 Upload Document
                  </button>
                </div>
              )}
              <input
                type="file"
                ref={imageInputRef}
                onChange={(e) => handleFileChange(e, 'image')}
                style={{ display: 'none' }}
                accept="image/*"
              />
              <input
                type="file"
                ref={documentInputRef}
                onChange={(e) => handleFileChange(e, 'document')}
                style={{ display: 'none' }}
                accept=".pdf,.doc,.docx,.txt"
              />
              <button 
                className="control-button send-button"
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
              >
                <span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Home
