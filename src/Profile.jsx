import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Sidebar from './Sidebar'

function Profile() {
    const [profile, setProfile] = useState(null);
    const [posts, setPosts] = useState([]);
    const [activeTab, setActiveTab] = useState('posts');
    
    useEffect(() => {
        axios.get('http://localhost:3000/profile')
            .then(data => setProfile(data.data))
            .catch(error => {
                console.error('Error fetching profile data:', error);
            });
            
        axios.get('http://localhost:3000/posts')
            .then(data => {
                // Filter posts by the current user's id
                const userPosts = data.data.filter(post => post.user.id === 101); // Assuming 101 is the current user's id
                setPosts(userPosts);
            })
            .catch(error => {
                console.error('Error fetching posts:', error);
            });
    }, []);
    
    function handleOnChange(e) {
        setProfile((prev) => ({
          ...prev,
          [e.target.name]: e.target.value
        }));
    }
    
    return (
        <div className='d-flex vh-100'>
            <div className='w-20'>
                <Sidebar/>
            </div>
            <div className='flex-grow-1' style={{ backgroundColor: 'var(--ig-background)', overflowY: 'auto' }}>
                <div className='profile-container'>
                    {profile ? (
                        <>
                            <div className='profile-header'>
                                <img 
                                    src={profile.profile_pic} 
                                    alt={profile.username} 
                                    className='profile-avatar'
                                />
                                <div className='profile-content'>
                                    <div className='profile-actions'>
                                        <h2 className='me-4'>{profile.username}</h2>
                                        <button className='btn btn-light me-2' style={{
                                            border: '1px solid var(--ig-border-color)',
                                            fontWeight: '600',
                                            fontSize: '14px',
                                            padding: '5px 16px',
                                            borderRadius: '8px'
                                        }}>Edit profile</button>
                                        <button className='btn btn-light' style={{
                                            border: '1px solid var(--ig-border-color)',
                                            fontWeight: '600',
                                            fontSize: '14px',
                                            padding: '5px 16px',
                                            borderRadius: '8px'
                                        }}>View archive</button>
                                    </div>
                                    
                                    <div className='profile-stats'>
                                        <div className='stat-item'>
                                            <span className='stat-number'>{posts.length}</span> posts
                                        </div>
                                        <div className='stat-item'>
                                            <span className='stat-number'>542</span> followers
                                        </div>
                                        <div className='stat-item'>
                                            <span className='stat-number'>256</span> following
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <p className='mb-0' style={{ fontWeight: '600' }}>John Doe</p>
                                        <p className='mb-0'>Photography enthusiast | Travel lover</p>
                                        <p className='mb-0'>www.example.com</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div style={{ 
                                borderTop: '1px solid var(--ig-border-color)',
                                display: 'flex',
                                justifyContent: 'center'
                            }}>
                                <div 
                                    className={`d-flex align-items-center mx-5 py-3 ${activeTab === 'posts' ? 'border-top border-dark' : ''}`}
                                    onClick={() => setActiveTab('posts')}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <i className={`bi bi-grid-3x3 me-2 ${activeTab === 'posts' ? '' : 'text-secondary'}`}></i>
                                    <span className={activeTab === 'posts' ? 'fw-semibold' : 'text-secondary'}>POSTS</span>
                                </div>
                                <div 
                                    className={`d-flex align-items-center mx-5 py-3 ${activeTab === 'saved' ? 'border-top border-dark' : ''}`}
                                    onClick={() => setActiveTab('saved')}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <i className={`bi bi-bookmark me-2 ${activeTab === 'saved' ? '' : 'text-secondary'}`}></i>
                                    <span className={activeTab === 'saved' ? 'fw-semibold' : 'text-secondary'}>SAVED</span>
                                </div>
                                <div 
                                    className={`d-flex align-items-center mx-5 py-3 ${activeTab === 'tagged' ? 'border-top border-dark' : ''}`}
                                    onClick={() => setActiveTab('tagged')}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <i className={`bi bi-person-badge me-2 ${activeTab === 'tagged' ? '' : 'text-secondary'}`}></i>
                                    <span className={activeTab === 'tagged' ? 'fw-semibold' : 'text-secondary'}>TAGGED</span>
                                </div>
                            </div>
                            
                            <div className='mt-4'>
                                {activeTab === 'posts' ? (
                                    posts.length > 0 ? (
                                        <div className='row g-2'>
                                            {posts.map(post => (
                                                <div className='col-4' key={post.id}>
                                                    <div style={{
                                                        aspectRatio: '1/1',
                                                        overflow: 'hidden',
                                                        position: 'relative',
                                                        cursor: 'pointer'
                                                    }}>
                                                        <img 
                                                            src={post.image} 
                                                            alt={post.caption} 
                                                            style={{
                                                                width: '100%',
                                                                height: '100%',
                                                                objectFit: 'cover'
                                                            }}
                                                        />
                                                        <div className='post-overlay' style={{
                                                            position: 'absolute',
                                                            top: 0,
                                                            left: 0,
                                                            width: '100%',
                                                            height: '100%',
                                                            background: 'rgba(0,0,0,0.3)',
                                                            opacity: 0,
                                                            transition: 'opacity 0.2s',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            color: 'white'
                                                        }} onMouseEnter={(e) => e.currentTarget.style.opacity = 1} 
                                                           onMouseLeave={(e) => e.currentTarget.style.opacity = 0}>
                                                            <div className='me-3'>
                                                                <i className='bi bi-heart-fill'></i> {post.likes}
                                                            </div>
                                                            <div>
                                                                <i className='bi bi-chat-fill'></i> {post.comments?.length || 0}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className='text-center my-5'>
                                            <div className='border border-dark rounded-circle d-inline-flex align-items-center justify-content-center mb-3' style={{width: '80px', height: '80px'}}>
                                                <i className='bi bi-camera' style={{fontSize: '36px'}}></i>
                                            </div>
                                            <h5>No Posts Yet</h5>
                                        </div>
                                    )
                                ) : activeTab === 'saved' ? (
                                    <div className='text-center my-5'>
                                        <div className='border border-dark rounded-circle d-inline-flex align-items-center justify-content-center mb-3' style={{width: '80px', height: '80px'}}>
                                            <i className='bi bi-bookmark' style={{fontSize: '36px'}}></i>
                                        </div>
                                        <h5>No Saved Posts</h5>
                                    </div>
                                ) : (
                                    <div className='text-center my-5'>
                                        <div className='border border-dark rounded-circle d-inline-flex align-items-center justify-content-center mb-3' style={{width: '80px', height: '80px'}}>
                                            <i className='bi bi-person-badge' style={{fontSize: '36px'}}></i>
                                        </div>
                                        <h5>No Tagged Posts</h5>
                                    </div>
                                )}
                            </div>
                            
                            {/* Admin edit section - hidden by default */}
                            <div className='mt-5 p-3' style={{display: 'none', border: '1px solid var(--ig-border-color)', borderRadius: '8px'}}>
                                <h4>Edit Profile</h4>
                                <div className='mb-3'>
                                    <label className='form-label'>Username</label>
                                    <input 
                                        type='text'  
                                        className="form-control"
                                        value={profile.username} 
                                        name="username" 
                                        onChange={handleOnChange}
                                    />
                                </div>
                                <div className='mb-3'>
                                    <label className='form-label'>Profile Picture URL</label>
                                    <input 
                                        type='text'  
                                        className="form-control"
                                        value={profile.profile_pic} 
                                        name="profile_pic"
                                        onChange={handleOnChange}
                                    />
                                </div>
                                <button className='btn btn-primary'>Update</button>
                            </div>
                        </>
                    ) : (
                        <div className='text-center my-5'>
                            <div className='spinner-border' role='status'>
                                <span className='visually-hidden'>Loading...</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Profile