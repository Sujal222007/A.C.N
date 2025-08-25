import React from 'react';
import ConfessionFeed from './components/ConfessionFeed';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', textAlign: 'center', padding: '20px' }}>
      <h1>🙈 ACN - Anonymous Confessions</h1>
      <p>Share your thoughts anonymously & see what others confess.</p>
      <ConfessionFeed />
    </div>
  );
}

export default App;
