import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Chat from './pages/Chat.jsx';
import Voice from './pages/Voice.jsx';

/**
 * Main App component.
 * Sets up routing for the three main views:
 * 1. Home / Dashboard (/)
 * 2. Chat Screen (/chat)
 * 3. Voice Input Screen (/voice)
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/voice" element={<Voice />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
