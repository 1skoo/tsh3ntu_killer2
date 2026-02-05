import React from 'react';
import './PostCard.css';

const PostCard = ({ title, body }) => {
  return (
    <article className="post-card">
      <h2 className="post-card__title">{title}</h2>
      <p className="post-card__body">{body}</p>
      <div className="post-card__footer">
        <a href="#" className="post-card__link">Читать далее →</a>
      </div>
    </article>
  );
};

export default PostCard;