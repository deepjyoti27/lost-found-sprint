import React, { useEffect, useState } from 'react';
import { AlertCircle, X, ChevronRight } from 'lucide-react';
import './MatchNotification.css';

const MatchNotification = ({ matches, onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (matches && matches.length > 0) {
      setTimeout(() => setVisible(true), 100); // Intro animation
    }
  }, [matches]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 300); // Wait for exit animation
  };

  if (!matches || matches.length === 0) return null;

  return (
    <div className={`match-notification-wrapper ${visible ? 'visible' : ''}`}>
      <div className="match-notification-card glass-panel">
        <button className="close-btn" onClick={handleClose}><X size={18} /></button>
        <div className="notification-header">
          <AlertCircle className="pulse-icon" size={24} />
          <h3>System Alert: {matches.length} Match{matches.length > 1 ? 'es' : ''} Found!</h3>
        </div>
        <p className="notification-desc">
          Our Smart Engine detected similar items in the database. Could one of these be what you're looking for?
        </p>
        <div className="matches-list">
          {matches.slice(0, 3).map((match, idx) => (
            <div key={match.id} className="match-item glass-panel">
              <img src={match.image_url ? `http://localhost:5000${match.image_url}` : 'https://via.placeholder.com/60'} alt="Item" className="match-thumb" />
              <div className="match-details">
                <h4>{match.title}</h4>
                <p>Location: {match.location || 'Unknown'}</p>
                <div className={`status-badge ${match.status}`}>{match.status.toUpperCase()}</div>
              </div>
              <ChevronRight className="go-icon" size={20} />
            </div>
          ))}
          {matches.length > 3 && (
            <div className="more-matches">...and {matches.length - 3} more</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MatchNotification;
