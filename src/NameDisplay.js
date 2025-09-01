// src/NameDisplay.js
import React, { useState } from 'react';
import './NameDisplay.css';

function NameDisplay() {
  const [name, setName] = useState('');

  return (
    <div className="container">
      <h2>Name Display</h2>
      <input
        type="text"
        placeholder="Type your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="input-field"
      />
      <p className="output-text">
        {name ? `Hello, ${name}!` : 'Your name will appear here.'}
      </p>
    </div>
  );
}

export default NameDisplay;