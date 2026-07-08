import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Calendar } from 'lucide-react';
import './PostCard.css';

const PostCard = ({ post }) => {
  return (
    <article className="post-card glass-panel animate-fade-in">
      <div className="post-card-content">
        <h2 className="post-title">
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h2>
        <p className="post-excerpt">
          {post.content.length > 150 ? `${post.content.substring(0, 150)}...` : post.content}
        </p>
        <div className="post-meta">
          <div className="author-info">
            <div className="author-avatar">{post.author.username.charAt(0).toUpperCase()}</div>
            <span className="author-name">{post.author.username}</span>
          </div>
          <div className="post-stats">
            <span className="stat"><Calendar size={14} /> {new Date(post.createdAt).toLocaleDateString()}</span>
            <span className="stat"><MessageSquare size={14} /> {post._count?.comments || 0} Comments</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
