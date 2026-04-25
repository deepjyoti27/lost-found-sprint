import React from 'react';
import { Search } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ onAddClick }) => {
  return (
    <nav className="navbar glass-panel">
      <div className="navbar-container">
        <Link to="/" className="brand" style={{ textDecoration: 'none' }}>
          <div className="pokeball-icon">
            <div className="pokeball-center"></div>
          </div>
          <h1 className="brand-name">PikaFind</h1>
        </Link>
        
        <div className="nav-actions">
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>PokéDex</NavLink>
          <NavLink to="/heatmap" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Hotspots</NavLink>
          <NavLink to="/leaderboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Hall of Fame</NavLink>
          <button className="btn-primary" onClick={onAddClick}>
            <Search size={20} />
            <span>Toss a Ball!</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
