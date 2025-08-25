import React, { useState } from 'react';

function ConfessionFeed() {
  const [confessions, setConfessions] = useState([]);
  const [input, setInput] = useState("");

  const handlePost = () => {
    if (input.trim()) {
      setConfessions([{ text: input, id: Date.now() }, ...confessions]);
      setInput("");
    }
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <textarea
        rows="3"
        placeholder="Write your anonymous confession..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: '300px', padding: '10px', borderRadius: '8px' }}
      />
      <br />
      <button onClick={handlePost} style={{ marginTop: '10px', padding: '8px 16px', borderRadius: '6px', background: 'black', color: 'white' }}>
        Post Confession
      </button>
      <div style={{ marginTop: '20px' }}>
        {confessions.length === 0 ? <p>No confessions yet. Be the first!</p> : null}
        {confessions.map((c) => (
          <div key={c.id} style={{ border: '1px solid #ddd', margin: '10px auto', padding: '10px', width: '320px', borderRadius: '8px', background: 'white' }}>
            {c.text}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ConfessionFeed;
