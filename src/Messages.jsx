import React, { useState } from 'react'
import Sidebar from './Sidebar'

function Messages() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [messageText, setMessageText] = useState('');
  
  const conversations = [
    {
      id: 1,
      user: { username: 'travel_girl', profilePic: 'https://picsum.photos/id/292/600/400' },
      lastMessage: 'Hey! How are you?',
      timestamp: '2h',
      unread: true
    },
    {
      id: 2,
      user: { username: 'chef_mario', profilePic: 'https://picsum.photos/id/1025/600/400' },
      lastMessage: 'Thanks for the recipe!',
      timestamp: '5h',
      unread: false
    },
    {
      id: 3,
      user: { username: 'art_by_ava', profilePic: 'https://picsum.photos/id/1074/600/400' },
      lastMessage: 'Love your latest post',
      timestamp: '1d',
      unread: false
    }
  ];
  
  const messages = selectedChat ? [
    {
      id: 1,
      sender: 'travel_girl',
      text: 'Hey! How are you?',
      timestamp: '2h',
      isOwn: false
    },
    {
      id: 2,
      sender: 'john_doe',
      text: 'I\'m good, thanks! How about you?',
      timestamp: '2h',
      isOwn: true
    },
    {
      id: 3,
      sender: 'travel_girl',
      text: 'Great! Just got back from an amazing trip',
      timestamp: '2h',
      isOwn: false
    }
  ] : [];
  
  const sendMessage = () => {
    if (messageText.trim()) {
      // Add message logic here
      setMessageText('');
    }
  };
  
  return (
    <div className='d-flex vh-100'>
      <div className='w-20'>
        <Sidebar />
      </div>
      
      <div className='messages-container' style={{ marginLeft: '240px', width: 'calc(100% - 240px)' }}>
        {/* Messages Sidebar */}
        <div className='messages-sidebar'>
          <div className='messages-header'>
            <h5 className='mb-0'>john_doe</h5>
            <i className='bi bi-pencil-square' style={{ fontSize: '20px', cursor: 'pointer' }}></i>
          </div>
          
          <div className='messages-list'>
            {conversations.map(conversation => (
              <div 
                key={conversation.id} 
                className={`message-item ${selectedChat?.id === conversation.id ? 'active' : ''}`}
                onClick={() => setSelectedChat(conversation)}
              >
                <img 
                  src={conversation.user.profilePic} 
                  alt={conversation.user.username} 
                  className='message-avatar'
                />
                <div className='message-content'>
                  <p className='message-username'>{conversation.user.username}</p>
                  <p className='message-preview'>
                    {conversation.lastMessage} · {conversation.timestamp}
                  </p>
                </div>
                {conversation.unread && (
                  <div style={{
                    width: '8px',
                    height: '8px',
                    backgroundColor: 'var(--ig-blue)',
                    borderRadius: '50%'
                  }}></div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Chat Area */}
        <div className='chat-area'>
          {selectedChat ? (
            <>
              <div className='chat-header'>
                <img 
                  src={selectedChat.user.profilePic} 
                  alt={selectedChat.user.username}
                  style={{ width: '24px', height: '24px', borderRadius: '50%', marginRight: '12px', objectFit: 'cover' }}
                />
                <span style={{ fontWeight: '600' }}>{selectedChat.user.username}</span>
              </div>
              
              <div className='chat-messages'>
                {messages.map(message => (
                  <div 
                    key={message.id}
                    style={{
                      display: 'flex',
                      justifyContent: message.isOwn ? 'flex-end' : 'flex-start',
                      marginBottom: '12px'
                    }}
                  >
                    <div style={{
                      maxWidth: '60%',
                      padding: '8px 16px',
                      borderRadius: '18px',
                      backgroundColor: message.isOwn ? 'var(--ig-blue)' : 'var(--ig-border-color)',
                      color: message.isOwn ? 'white' : 'var(--ig-primary-text)',
                      fontSize: '14px'
                    }}>
                      {message.text}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className='chat-input-container'>
                <div style={{ position: 'relative', flex: 1, marginRight: '8px' }}>
                  <input
                    type="text"
                    placeholder="Message..."
                    className="chat-input"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  />
                  <div style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    gap: '8px'
                  }}>
                    <i className='bi bi-emoji-smile' style={{ cursor: 'pointer', color: 'var(--ig-secondary-text)' }}></i>
                    <i className='bi bi-image' style={{ cursor: 'pointer', color: 'var(--ig-secondary-text)' }}></i>
                    <i className='bi bi-heart' style={{ cursor: 'pointer', color: 'var(--ig-secondary-text)' }}></i>
                  </div>
                </div>
                {messageText.trim() && (
                  <button 
                    onClick={sendMessage}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--ig-blue)',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Send
                  </button>
                )}
              </div>
            </>
          ) : (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              textAlign: 'center'
            }}>
              <div style={{
                width: '96px',
                height: '96px',
                border: '2px solid var(--ig-primary-text)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px'
              }}>
                <i className='bi bi-send' style={{ fontSize: '48px' }}></i>
              </div>
              <h3>Your Messages</h3>
              <p style={{ color: 'var(--ig-secondary-text)', marginBottom: '24px' }}>
                Send private photos and messages to a friend or group.
              </p>
              <button className='btn btn-primary'>Send Message</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Messages;
