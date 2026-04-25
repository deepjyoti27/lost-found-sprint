import React, { useState, useEffect } from 'react';
import { Trophy, Medal, Award, Star } from 'lucide-react';
import './Leaderboard.css';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/leaderboard');
        const json = await res.json();
        if (json.data) {
          setLeaders(json.data);
        }
      } catch (err) {
        console.error('Failed to fetch leaderboard:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchLeaders();
  }, []);

  const getRankIcon = (index) => {
    switch(index) {
      case 0: return <Trophy className="rank-icon gold" size={32} />;
      case 1: return <Medal className="rank-icon silver" size={28} />;
      case 2: return <Award className="rank-icon bronze" size={28} />;
      default: return <span className="rank-number">#{index + 1}</span>;
    }
  };

  return (
    <div className="leaderboard-page" style={{width: '100%', minHeight: '100vh', paddingTop: '2rem'}}>
      <main className="main-content">
        <div className="leaderboard-header">
          <Star className="star-icon left" size={40} />
          <h2 className="title-glow">Hall of Fame</h2>
          <Star className="star-icon right" size={40} />
          <p className="subtitle">Top Agents with the highest Trusted Finder Scores</p>
        </div>

        <div className="leaderboard-container glass-panel">
          {loading ? (
            <div className="loading-data">Compiling Ranking Data...</div>
          ) : leaders.length === 0 ? (
            <div className="loading-data">No agents on the leaderboard yet. Be the first!</div>
          ) : (
            <div className="leaders-list">
              {leaders.map((leader, index) => (
                <div key={leader.username} className={`leader-row rank-${index + 1}`}>
                  <div className="leader-rank">
                    {getRankIcon(index)}
                  </div>
                  <div className="leader-info">
                    <h3 className="leader-name">{leader.username}</h3>
                    <p className="leader-stats">Items Returned: {leader.returns_count}</p>
                  </div>
                  <div className="leader-score">
                    <span className="score-value">{leader.score}</span>
                    <span className="score-label">XP</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Leaderboard;
