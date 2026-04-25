import React, { useState, useEffect } from 'react';
import { Target, Activity, MapPin } from 'lucide-react';
import './Heatmap.css';

const Heatmap = () => {
  const [hotspots, setHotspots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotspots = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/hotspots');
        const json = await res.json();
        if (json.data) {
          setHotspots(json.data);
        }
      } catch (err) {
        console.error('Failed to fetch hotspots:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchHotspots();
  }, []);

  const maxCount = hotspots.length > 0 ? hotspots[0].count : 1;

  return (
    <div className="heatmap-page" style={{width: '100%', minHeight: '100vh', paddingTop: '2rem'}}>
      <main className="main-content">
        <div className="heatmap-header">
          <Target className="radar-icon" size={48} />
          <h2 className="title-glow">Hotspot Radar</h2>
          <p className="subtitle">Real-time scan of highest frequency lost-item zones</p>
        </div>

        <div className="radar-container glass-panel">
          <div className="radar-grid">
            {/* Decorative radar background */}
            <div className="radar-circle circle-1"></div>
            <div className="radar-circle circle-2"></div>
            <div className="radar-circle circle-3"></div>
            <div className="radar-scanner"></div>

            {loading ? (
              <div className="loading-scan">Scanning Sectors...</div>
            ) : hotspots.length === 0 ? (
              <div className="loading-scan">No data anomalies found. Campus is safe!</div>
            ) : (
              <div className="hotspots-list">
                {hotspots.map((spot, index) => {
                  const percentage = (spot.count / maxCount) * 100;
                  const isCritical = index === 0 && spot.count > 1; // Top spot with >1 items

                  return (
                    <div key={index} className={`hotspot-row ${isCritical ? 'critical' : ''}`}>
                      <div className="hotspot-info">
                        <MapPin size={18} className="pin-icon" />
                        <span className="location-name">{spot.location}</span>
                        {isCritical && <Activity size={16} className="danger-icon" />}
                      </div>
                      
                      <div className="hotspot-bar-container">
                        <div className="hotspot-bar" style={{ width: `${Math.max(percentage, 5)}%` }}>
                          <span className="hotspot-count">{spot.count} {spot.count === 1 ? 'Item' : 'Items'}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Heatmap;
