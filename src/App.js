// src/App.js

import React from 'react';
// ✅ Correct: No curly braces for default imports
import HomePage from './Homepage';
import './App.css';

// ❌ Incorrect: This causes the error you're seeing
// import { HomePage } from './HomePage';

function App() {
  return (
    <div className="App">
      <HomePage />
    </div>
  );
}

export default App;