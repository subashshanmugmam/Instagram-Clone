import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Feed from './Feed'
import Suggestions from './Suggestions'

// Search Modal Component
function SearchModal({ isOpen, onClose }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  
  const handleSearch = (query) => {
    setSearchQuery(query);
    // Simulate search results
    if (query.trim()) {
      setSearchResults([
        { id: 1, username: 'john_doe', name: 'John Doe', profilePic: 'https://picsum.photos/id/1011/600/400' },
        { id: 2, username: 'travel_girl', name: 'Travel Girl', profilePic: 'https://picsum.photos/id/292/600/400' },
        { id: 3, username: 'chef_mario', name: 'Chef Mario', profilePic: 'https://picsum.photos/id/1025/600/400' },
      ].filter(user => user.username.toLowerCase().includes(query.toLowerCase())));
    } else {
      setSearchResults([]);
    }
  };
  
  return (
    <div className={`search-modal ${isOpen ? 'active' : ''}`}>
      <div className="search-header">
        <h5 className="mb-3">Search</h5>
        <input
          type="text"
          className="search-input"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          autoFocus
        />
      </div>
      <div className="search-results">
        {searchResults.map(user => (
          <div key={user.id} className="search-result-item">
            <img src={user.profilePic} alt={user.username} className="post-profile-pic" />
            <div>
              <div style={{ fontWeight: '600', fontSize: '14px' }}>{user.username}</div>
              <div style={{ color: 'var(--ig-secondary-text)', fontSize: '14px' }}>{user.name}</div>
            </div>
          </div>
        ))}
        {searchQuery && searchResults.length === 0 && (
          <div className="text-center p-4 text-secondary">No results found</div>
        )}
      </div>
    </div>
  );
}

// Notifications Modal Component
function NotificationsModal({ isOpen, onClose }) {
  const notifications = [
    {
      id: 1,
      user: { username: 'travel_girl', profilePic: 'https://picsum.photos/id/292/600/400' },
      action: 'liked your photo',
      time: '2h',
      image: 'https://picsum.photos/id/1011/600/400'
    },
    {
      id: 2,
      user: { username: 'chef_mario', profilePic: 'https://picsum.photos/id/1025/600/400' },
      action: 'started following you',
      time: '4h'
    },
    {
      id: 3,
      user: { username: 'art_by_ava', profilePic: 'https://picsum.photos/id/1074/600/400' },
      action: 'commented on your post',
      time: '1d'
    }
  ];
  
  return (
    <div className={`notifications-modal ${isOpen ? 'active' : ''}`}>
      <div className="search-header">
        <h5 className="mb-0">Notifications</h5>
      </div>
      <div style={{ padding: '16px 0' }}>
        {notifications.map(notification => (
          <div key={notification.id} className="notification-item">
            <img src={notification.user.profilePic} alt={notification.user.username} className="notification-avatar" />
            <div className="notification-content">
              <p className="notification-text">
                <strong>{notification.user.username}</strong> {notification.action}
              </p>
              <p className="notification-time">{notification.time}</p>
            </div>
            {notification.image && (
              <img src={notification.image} alt="Post" style={{ width: '44px', height: '44px', objectFit: 'cover' }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Create Post Modal Component
function CreatePostModal({ isOpen, onClose }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [caption, setCaption] = useState('');
  
  return (
    <div className={`modal fade ${isOpen ? 'show d-block' : ''}`} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Create new post</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body text-center">
            {!selectedFile ? (
              <div style={{ padding: '60px 0' }}>
                <i className="bi bi-camera" style={{ fontSize: '60px', color: 'var(--ig-secondary-text)' }}></i>
                <p className="mt-3">Drag photos and videos here</p>
                <button className="btn btn-primary">Select from computer</button>
              </div>
            ) : (
              <div>
                <img src={selectedFile} alt="Preview" style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }} />
                <textarea
                  className="form-control mt-3"
                  placeholder="Write a caption..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  rows="3"
                />
              </div>
            )}
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="button" className="btn btn-primary">Share</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  
  return (
    <div className='d-flex vh-100'>
      <div className='w-20'>
        <Sidebar
          onSearchClick={() => {
            setShowSearch(!showSearch);
            setShowNotifications(false);
          }}
          onNotificationsClick={() => {
            setShowNotifications(!showNotifications);
            setShowSearch(false);
          }}
          onCreateClick={() => setShowCreatePost(true)}
          onMessagesClick={() => setShowMessages(true)}
        />
      </div>
      
      <SearchModal isOpen={showSearch} onClose={() => setShowSearch(false)} />
      <NotificationsModal isOpen={showNotifications} onClose={() => setShowNotifications(false)} />
      <CreatePostModal isOpen={showCreatePost} onClose={() => setShowCreatePost(false)} />
      
      <div 
        className='flex-grow-1 d-flex justify-content-center' 
        style={{ 
          backgroundColor: 'var(--ig-background)',
          marginLeft: showSearch || showNotifications ? '375px' : '0',
          transition: 'margin-left 0.3s ease'
        }}
      >
        <div className='w-50' style={{ marginLeft: '240px' }}>
          <Feed/>
        </div>
        <div className='w-30'>
          <Suggestions/>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <div className="mobile-nav d-md-none">
        <div className="mobile-nav-item">
          <i className="bi bi-house-door"></i>
        </div>
        <div className="mobile-nav-item">
          <i className="bi bi-search"></i>
        </div>
        <div className="mobile-nav-item">
          <i className="bi bi-plus-square"></i>
        </div>
        <div className="mobile-nav-item">
          <i className="bi bi-heart"></i>
        </div>
        <div className="mobile-nav-item">
          <img 
            src="https://picsum.photos/id/1011/600/400" 
            alt="Profile" 
            style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }}
          />
        </div>
      </div>
    </div>
  )
}

export default App