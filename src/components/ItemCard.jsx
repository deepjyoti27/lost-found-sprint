import React, { useState } from 'react';
import { MapPin, Calendar, User, Search, CheckCircle } from 'lucide-react';
import './ItemCard.css';

const ItemCard = ({ item }) => {
  const [resolved, setResolved] = useState(item.is_resolved === 1);
  const isLost = item.status === 'lost';
  const imageUrl = item.image_url 
    ? `http://localhost:5000${item.image_url}` 
    : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png`; 
  
  const [isClaiming, setIsClaiming] = useState(false);
  const [agentName, setAgentName] = useState('');

  const initiateClaim = () => {
    if (resolved) return;
    setIsClaiming(true);
  };

  const handleClaim = async () => {
    if (!agentName) return;

    try {
      const res = await fetch(`http://localhost:5000/api/clues/${item.id}/return`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: agentName })
      });
      const data = await res.json();
      if (res.ok) {
        setResolved(true);
        setIsClaiming(false);
        alert(`Success: ${data.message}`);
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (err) {
      console.error(err);
      alert('Network error while returning item.');
    }
  };

  return (
    <div className={`item-card glass-panel animate-fade-in ${resolved ? 'resolved-card' : ''}`}>
      <div className="card-image-container" style={{background: isLost ? '#fff1f0' : '#f6ffed'}}>
        {item.image_url ? (
          <img src={imageUrl} alt={item.title} className="card-image" style={{ opacity: resolved ? 0.4 : 1 }} />
        ) : (
          <div className="card-image-placeholder">
            <img src={imageUrl} alt="Placeholder" style={{width: '64px', opacity: resolved ? 0.2 : 0.5}} />
          </div>
        )}
        <div className="card-badges">
          {resolved && (
            <span className="badge" style={{backgroundColor: '#10b981', color: '#fff'}}>
              <CheckCircle size={12} style={{marginRight: '4px', display:'inline', verticalAlign:'middle'}} />
              RESOLVED
            </span>
          )}
          {!resolved && (
            <span className={`badge ${isLost ? 'badge-lost' : 'badge-found'}`}>
              {isLost ? 'LOST' : 'FOUND'}
            </span>
          )}
          <span className="badge badge-category">{item.category}</span>
        </div>
      </div>
      
      <div className="card-content">
        <h3 className="card-title" style={{ textDecoration: resolved ? 'line-through' : 'none' }}>{item.title}</h3>
        <p className="card-description">{item.description}</p>
        
        <div className="card-details">
          <div className="detail-item">
            <MapPin size={16} />
            <span>{item.location}</span>
          </div>
          <div className="detail-item">
            <Calendar size={16} />
            <span>{new Date(item.date).toLocaleDateString()}</span>
          </div>
          <div className="detail-item">
            <User size={16} />
            <span>{item.contact}</span>
          </div>
        </div>
      </div>
      
      <div className="card-footer">
        {isClaiming && !resolved ? (
          <div className="claim-input-container" style={{display: 'flex', gap: '0.5rem', width: '100%'}}>
            <input 
              type="text" 
              placeholder="Enter Agent Name..." 
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              style={{flex: 1, padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', color: '#333'}}
            />
            <button onClick={handleClaim} className="btn-primary" style={{padding: '0.5rem 1rem'}}>Claim!</button>
          </div>
        ) : (
          <button 
            className="btn-primary w-full" 
            onClick={initiateClaim}
            disabled={resolved}
            style={{
              background: resolved ? '#e5e7eb' : (isLost ? '#ffaaa5' : '#a8e6cf'), 
              border: 'none', 
              color: resolved ? '#9ca3af' : '#333',
              cursor: resolved ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s'
            }}
          >
            {resolved ? 'Bounty Claimed ✅' : (isLost ? 'Return Item (Claim +100XP)' : 'Claim Item (Verify Identity)')}
          </button>
        )}
      </div>
    </div>
  );
};

export default ItemCard;
