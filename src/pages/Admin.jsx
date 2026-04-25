import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Trash2, ArrowLeft } from 'lucide-react';
import '../App.css';

const Admin = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/clues');
      const json = await res.json();
      if (json.data) {
        setItems(json.data);
      }
    } catch (err) {
      console.error('Error fetching admin items:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure Professor Oak? This will delete the item permanently!")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/clues/${id}`, {
        method: 'DELETE'
      });
      if(res.ok) {
        setItems(items.filter(item => item.id !== id));
      }
    } catch(err) {
      console.error('Error deleting:', err);
    }
  };

  return (
    <div className="home-container" style={{maxWidth: '1000px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '2rem'}}>
        <Link to="/dashboard" className="btn-outline" style={{padding: '0.5rem 1rem'}}>
          <ArrowLeft size={16} /> Back to Dex
        </Link>
        <h1 style={{color: '#3c5aa6', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
          <Shield color="#ffcb05" /> Professor Oak's Lab
        </h1>
        <div style={{width: '100px'}}></div>
      </div>

      <div className="glass-panel" style={{width: '100%', padding: '2rem'}}>
        <h3 style={{marginBottom: '1rem'}}>Manage Registered Items</h3>
        
        {loading ? <p>Loading Database...</p> : (
          <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
            <thead>
              <tr style={{borderBottom: '2px solid #eee'}}>
                <th style={{padding: '1rem', color: '#888'}}>ID</th>
                <th style={{padding: '1rem', color: '#888'}}>Title</th>
                <th style={{padding: '1rem', color: '#888'}}>Status</th>
                <th style={{padding: '1rem', color: '#888'}}>Location</th>
                <th style={{padding: '1rem', color: '#888'}}>Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} style={{borderBottom: '1px solid #eee', transition: 'background 0.2s'}} onMouseOver={e => e.currentTarget.style.background = '#fafafa'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{padding: '1rem', fontWeight: 'bold'}}>#{item.id}</td>
                  <td style={{padding: '1rem'}}>{item.title}</td>
                  <td style={{padding: '1rem'}}>
                    <span className={`badge ${item.status === 'lost' ? 'badge-lost' : 'badge-found'}`}>
                      {item.status.toUpperCase()}
                    </span>
                  </td>
                  <td style={{padding: '1rem', color: '#666'}}>{item.location}</td>
                  <td style={{padding: '1rem'}}>
                    <button 
                      onClick={() => handleDelete(item.id)}
                      style={{background: '#ffaaa5', border: 'none', color: '#8c1e16', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'}}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr><td colSpan="5" style={{padding: '2rem', textAlign: 'center'}}>No items in the lab.</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Admin;
