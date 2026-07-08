import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const isEditing = !!id;

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }

    if (isEditing) {
      const fetchPost = async () => {
        try {
          const res = await axios.get(`http://localhost:5000/api/posts/${id}`);
          if (res.data.authorId !== user.id) {
            navigate('/');
          } else {
            setTitle(res.data.title);
            setContent(res.data.content);
          }
        } catch (err) {
          setError('Failed to fetch post');
        }
      };
      fetchPost();
    }
  }, [id, user, navigate, isEditing]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`http://localhost:5000/api/posts/${id}`, { title, content });
        navigate(`/posts/${id}`);
      } else {
        const res = await axios.post('http://localhost:5000/api/posts', { title, content });
        navigate(`/posts/${res.data.id}`);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save post');
    }
  };

  return (
    <div className="container page-container">
      <div className="glass-panel animate-fade-in" style={{ padding: '3rem', maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="text-gradient" style={{ marginBottom: '2rem', textAlign: 'center' }}>
          {isEditing ? 'Edit Post' : 'Create New Post'}
        </h1>
        {error && <div style={{ color: 'var(--error)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Title</label>
            <input
              type="text"
              className="input-field"
              placeholder="Enter an engaging title..."
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ fontSize: '1.25rem', fontWeight: '500' }}
            />
          </div>
          
          <div className="input-group">
            <label>Content</label>
            <textarea
              className="input-field"
              rows="12"
              placeholder="Write your story here..."
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{ resize: 'vertical', minHeight: '200px' }}
            ></textarea>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
            <button type="button" onClick={() => navigate(-1)} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Update Post' : 'Publish Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
