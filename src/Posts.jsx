import React, { useEffect, useState } from 'react'

function Posts() {
    const [posts, setPosts] = useState([]);
    const [liked, setLiked] = useState({});
    const [saved, setSaved] = useState({});
    const [comments, setComments] = useState({});
    const [showComments, setShowComments] = useState({});
    const [newComment, setNewComment] = useState({});
    
    useEffect(() => { 
        fetch("http://localhost:3000/posts")
        .then((data) => data.json())
        .then((data) => setPosts(data))
        .catch(err => console.log(err))
    }, []);
    
    const handleLike = (postId) => {
        setLiked(prev => ({...prev, [postId]: !prev[postId]}));
    };
    
    const handleSave = (postId) => {
        setSaved(prev => ({...prev, [postId]: !prev[postId]}));
    };
    
    const handleCommentSubmit = (postId) => {
        if (newComment[postId]?.trim()) {
            setComments(prev => ({
                ...prev,
                [postId]: [
                    ...(prev[postId] || []),
                    {
                        user: 'john_doe', // Current user
                        comment: newComment[postId],
                        timestamp: new Date().toISOString()
                    }
                ]
            }));
            setNewComment(prev => ({...prev, [postId]: ''}));
        }
    };
    
    const toggleComments = (postId) => {
        setShowComments(prev => ({...prev, [postId]: !prev[postId]}));
    };
    
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInSeconds = Math.floor((now - date) / 1000);
        
        if (diffInSeconds < 60) return `${diffInSeconds}s`;
        const diffInMinutes = Math.floor(diffInSeconds / 60);
        if (diffInMinutes < 60) return `${diffInMinutes}m`;
        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) return `${diffInHours}h`;
        const diffInDays = Math.floor(diffInHours / 24);
        if (diffInDays < 7) return `${diffInDays}d`;
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };
    
    return (
        <div>
            {posts.length > 0 ? (
                <div>
                    {posts.map((post) => (
                        <div className="post-container" key={post.id}>
                            <div className="post-header">
                                <img 
                                    className="post-profile-pic"
                                    src={post.user.profile_pic} 
                                    alt={post.user.username}
                                />
                                <div className="post-username">{post.user.username}</div>
                                <div className="post-more-options">
                                    <i className="bi bi-three-dots"></i>
                                </div>
                            </div>
                            
                            <img 
                                className="post-image"
                                src={post.image} 
                                alt="post" 
                                onDoubleClick={() => handleLike(post.id)} 
                            />
                            
                            <div className="post-actions">
                                <i 
                                    className={`bi ${liked[post.id] ? 'bi-heart-fill liked' : 'bi-heart'} post-action-icon`}
                                    onClick={() => handleLike(post.id)}
                                ></i>
                                <i 
                                    className="bi bi-chat post-action-icon"
                                    onClick={() => toggleComments(post.id)}
                                ></i>
                                <i className="bi bi-send post-action-icon"></i>
                                <i 
                                    className={`bi ${saved[post.id] ? 'bi-bookmark-fill saved' : 'bi-bookmark'} post-action-icon post-save-icon`}
                                    onClick={() => handleSave(post.id)}
                                ></i>
                            </div>
                            
                            <div className="post-likes">
                                {liked[post.id] ? post.likes + 1 : post.likes} likes
                            </div>
                            
                            <div className="post-caption">
                                <span className="post-caption-username">{post.user.username}</span>
                                {post.caption}
                            </div>
                            
                            {(post.comments?.length > 0 || comments[post.id]?.length > 0) && (
                                <div 
                                    className="post-comments" 
                                    onClick={() => toggleComments(post.id)}
                                >
                                    View all {(post.comments?.length || 0) + (comments[post.id]?.length || 0)} comments
                                </div>
                            )}
                            
                            {showComments[post.id] && (
                                <div style={{ padding: '0 16px 8px' }}>
                                    {post.comments?.map((comment, index) => (
                                        <div key={index} style={{ marginBottom: '8px', fontSize: '14px' }}>
                                            <span style={{ fontWeight: '600', marginRight: '5px' }}>
                                                {comment.user}
                                            </span>
                                            {comment.comment}
                                        </div>
                                    ))}
                                    {comments[post.id]?.map((comment, index) => (
                                        <div key={`new-${index}`} style={{ marginBottom: '8px', fontSize: '14px' }}>
                                            <span style={{ fontWeight: '600', marginRight: '5px' }}>
                                                {comment.user}
                                            </span>
                                            {comment.comment}
                                        </div>
                                    ))}
                                </div>
                            )}
                            
                            <div className="post-timestamp">
                                {formatDate(post.timestamp)}
                            </div>
                            
                            <div className="post-comment-section">
                                <i className="bi bi-emoji-smile" style={{ marginRight: '12px', fontSize: '20px', cursor: 'pointer' }}></i>
                                <input
                                    type="text"
                                    placeholder="Add a comment..."
                                    className="comment-input"
                                    value={newComment[post.id] || ''}
                                    onChange={(e) => setNewComment(prev => ({...prev, [post.id]: e.target.value}))}
                                    onKeyPress={(e) => e.key === 'Enter' && handleCommentSubmit(post.id)}
                                />
                                <button 
                                    className="comment-post-btn"
                                    disabled={!newComment[post.id]?.trim()}
                                    onClick={() => handleCommentSubmit(post.id)}
                                >
                                    Post
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
                    <div className="spinner-border text-secondary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Posts;