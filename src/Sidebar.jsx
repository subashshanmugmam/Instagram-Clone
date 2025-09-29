import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Sidebar({ onSearchClick, onNotificationsClick, onMessagesClick, onCreateClick }) {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState('home');
  
  const handleItemClick = (item) => {
    setActiveItem(item);
    
    switch(item) {
      case 'home':
        navigate('/');
        break;
      case 'search':
        onSearchClick?.();
        break;
      case 'explore':
        // Navigate to explore page when implemented
        break;
      case 'reels':
        // Navigate to reels page when implemented
        break;
      case 'messages':
            navigate('/messages');
            break;
      case 'notifications':
        onNotificationsClick?.();
        break;
      case 'create':
        onCreateClick?.();
        break;
      case 'profile':
        navigate('/profile');
        break;
      default:
        break;
    }
  }
  
  return (
    <div className='sidebar'>
      <div className='d-flex flex-column h-100'>
        <div>
          <div className="instagram-logo mb-4">
            <svg width="103" height="29" viewBox="0 0 103 29" fill="none">
              <text x="0" y="20" fontFamily="Instagram" fontSize="20" fontWeight="bold">Instagram</text>
            </svg>
          </div>
          
          <div 
            className={`sidebar-item ${activeItem === 'home' ? 'active' : ''}`}
            onClick={() => handleItemClick('home')}
          >
            <i className={`bi ${activeItem === 'home' ? 'bi-house-door-fill' : 'bi-house-door'}`}></i>
            <span>Home</span>
          </div>
          
          <div 
            className={`sidebar-item ${activeItem === 'search' ? 'active' : ''}`}
            onClick={() => handleItemClick('search')}
          >
            <i className="bi bi-search"></i>
            <span>Search</span>
          </div>
          
          <div 
            className={`sidebar-item ${activeItem === 'explore' ? 'active' : ''}`}
            onClick={() => handleItemClick('explore')}
          >
            <i className={`bi ${activeItem === 'explore' ? 'bi-compass-fill' : 'bi-compass'}`}></i>
            <span>Explore</span>
          </div>
          
          <div 
            className={`sidebar-item ${activeItem === 'reels' ? 'active' : ''}`}
            onClick={() => handleItemClick('reels')}
          >
            <i className="bi bi-film"></i>
            <span>Reels</span>
          </div>
          
          <div 
            className={`sidebar-item ${activeItem === 'messages' ? 'active' : ''}`}
            onClick={() => handleItemClick('messages')}
          >
            <i className={`bi ${activeItem === 'messages' ? 'bi-chat-fill' : 'bi-chat'}`}></i>
            <span>Messages</span>
          </div>
          
          <div 
            className={`sidebar-item ${activeItem === 'notifications' ? 'active' : ''}`}
            onClick={() => handleItemClick('notifications')}
          >
            <i className={`bi ${activeItem === 'notifications' ? 'bi-heart-fill' : 'bi-heart'}`}></i>
            <span>Notifications</span>
          </div>
          
          <div 
            className={`sidebar-item ${activeItem === 'create' ? 'active' : ''}`}
            onClick={() => handleItemClick('create')}
          >
            <i className="bi bi-plus-square"></i>
            <span>Create</span>
          </div>
          
          <div 
            className={`sidebar-item ${activeItem === 'profile' ? 'active' : ''}`}
            onClick={() => handleItemClick('profile')}
          >
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              marginRight: '16px',
              border: activeItem === 'profile' ? '2px solid #000' : '1px solid #dbdbdb',
              overflow: 'hidden'
            }}>
              <img 
                src="https://picsum.photos/id/1011/600/400"
                alt="Profile" 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>
            <span>Profile</span>
          </div>
        </div>
        
        <div className='sidebar-bottom'>
          <div 
            className={`sidebar-item ${activeItem === 'threads' ? 'active' : ''}`}
            onClick={() => handleItemClick('threads')}
          >
            <i className="bi bi-threads"></i>
            <span>Threads</span>
          </div>
          
          <div 
            className={`sidebar-item ${activeItem === 'more' ? 'active' : ''}`}
            onClick={() => handleItemClick('more')}
          >
            <i className="bi bi-list"></i>
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar;
