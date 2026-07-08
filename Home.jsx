import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PostCard from '../components/PostCard';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/posts');
        setPosts(res.data);
      } catch (err) {
        console.error('Error fetching posts:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return <div className="container page-container"><p>Loading posts...</p></div>;

  return (
    <div className="container page-container">
      <h1 className="text-gradient" style={{ marginBottom: '2rem', textAlign: 'center', fontSize: '3rem' }}>Latest Posts</h1>
      <div className="posts-feed">
        {posts.length === 0 ? (
          <p style={{ textAlign: 'center' }}>No posts yet. Be the first to write one!</p>
        ) : (
          posts.map(post => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  );
};

export default Home;
