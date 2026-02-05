import React from 'react';
import Header from './components/Header/Header';
import PostList from './components/PostList/PostList';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <PostList />
      <Footer />
    </div>
  );
}

export default App;