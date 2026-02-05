import React, { useState, useEffect } from 'react';
import PostCard from '../PostCard/PostCard';
import './PostList.css';

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.slice(0, 6)); 
        setLoading(false);
      })
      .catch((err) => {
        console.error("Ошибка:", err);
        setLoading(false);
      });
  }, []);

  return (
    <main className="container post-list-section">
      {loading ? (
        <p className="loading-text">Загрузка статей...</p>
      ) : (
        <div className="post-list">
          {posts.map((post) => (
            <PostCard 
              key={post.id} 
              title={post.title} 
              body={post.body} 
            />
          ))}
        </div>
      )}
    </main>
  );
};

export default PostList;