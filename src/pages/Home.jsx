import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Map, CheckCircle } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="pokemon-title">PIKAFIND</h1>
        <h2 className="subtitle">Gotta find 'em all!</h2>
        <p className="description">
          Welcome to the friendliest Lost & Found portal! Dropped your favorite hoodie? Found a mysterious set of keys? Register them here to unite trainers with their lost items fast.
        </p>
        
        <div className="cta-group">
          <Link to="/dashboard" className="btn-primary">Open PokéDex</Link>
          <a href="#how-it-works" className="btn-outline">How it Works</a>
        </div>
      </div>

      <div id="how-it-works" className="features-section">
        <div className="feature-card glass-panel" style={{ borderColor: 'var(--primary-blue)' }}>
          <Search className="feature-icon" size={40} style={{ color: 'var(--primary-blue)' }} />
          <h3>Search the Wild</h3>
          <p>Scan the database for your missing items with our powerful matching search.</p>
        </div>
        
        <div className="feature-card glass-panel" style={{ borderColor: 'var(--primary-yellow)' }}>
          <Map className="feature-icon" size={40} style={{ color: 'var(--primary-yellow)' }} />
          <h3>Toss a Ball</h3>
          <p>Found something? Throw a report to log its exact location so the owner can track it down.</p>
        </div>
        
        <div className="feature-card glass-panel" style={{ borderColor: 'var(--primary-green)' }}>
          <CheckCircle className="feature-icon" size={40} style={{ color: 'var(--primary-green)' }} />
          <h3>Safe Return</h3>
          <p>Only verified trainers can claim their lost gear, ensuring completely safe returns.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
