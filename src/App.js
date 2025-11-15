// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// Pages
function Home() {
  return (
    <div>
      <h1>Welcome to Little Lemon!</h1>
      <p>Reserve your table easily and enjoy our delicious menu.</p>
    </div>
  );
}

function Booking() {
  return (
    <div>
      <h1>Book a Table</h1>
      <p>Booking form will go here.</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>About Little Lemon</h1>
      <p>Learn more about our story and our restaurant.</p>
    </div>
  );
}

// Main App component
function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: '1rem', backgroundColor: '#f2f2f2' }}>
        <Link to="/" style={{ marginRight: '1rem' }}>Home</Link>
        <Link to="/booking" style={{ marginRight: '1rem' }}>Booking</Link>
        <Link to="/about">About</Link>
      </nav>
      <div style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
