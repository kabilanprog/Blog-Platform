import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Trash2 } from 'lucide-react';
import './CommentList.css';

const CommentList = ({ postId, comments, setComments }) => {
  const { user } = useContext(AuthContext);
  const [newComment, setNewComment] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const res = await axios.post(`http://localhost:5000/api/posts/${postId}/comments`, {
        content: newComment
      });
      setComments([res.data, ...comments]);
      setNewComment('');
    } catch (err) {
      console.error('Error adding comment', err);
    }
  };

  const handleDelete = async (commentId) => {
    try {
      await axios.delete(`http://localhost:5000/api/posts/${postId}/comments/${commentId}`);
      setComments(comments.filter(c => c.id !== commentId));
    } catch (err) {
      console.error('Error deleting comment', err);
    }
  };

  return (
    <div className="comments-section">
      <h3>Comments ({comments.length})</h3>
      
      {user ? (
        <form onSubmit={handleSubmit} className="comment-form glass-panel">
          <textarea
            className="input-field"
            rows="3"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          ></textarea>
          <button type="submit" className="btn btn-primary btn-sm">Post Comment</button>
        </form>
      ) : (
        <div className="login-prompt glass-panel">
          <p>Please log in to leave a comment.</p>
        </div>
      )}

      <div className="comments-list">
        {comments.map(comment => (
          <div key={comment.id} className="comment-item glass-panel">
            <div className="comment-header">
              <span className="comment-author">{comment.author.username}</span>
              <span className="comment-date">{new Date(comment.createdAt).toLocaleDateString()}</span>
            </div>
            <p className="comment-content">{comment.content}</p>
            {user && user.id === comment.authorId && (
              <button onClick={() => handleDelete(comment.id)} className="btn-delete">
                <Trash2 size={14} /> Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentList;
