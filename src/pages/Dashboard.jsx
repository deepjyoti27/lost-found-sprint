import React, { useState, useEffect, useMemo } from 'react';
import SearchBar from '../components/SearchBar';
import ItemCard from '../components/ItemCard';
import '../App.css';

const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchClues = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/clues');
      const json = await res.json();
      if (json.data) {
        setItems(json.data);
      }
    } catch (err) {
      console.error('Error fetching items:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClues();
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch = 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.location && item.location.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
      const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
      
      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [items, searchQuery, filterStatus, filterCategory]);

  return (
    <div style={{width: '100%'}}>
      <main className="main-content">
        <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', color: '#3c5aa6', fontFamily: 'var(--header-font)', textShadow: '2px 2px 0px rgba(0,0,0,0.1)' }}>PokéDex Logs</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Scan through all the items registered on campus!</p>
        </div>

        <SearchBar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
        />

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#3c5aa6', fontFamily: 'var(--header-font)', fontSize: '1.5rem' }}>Loading PokéDex...</div>
        ) : (
          <div className="items-grid">
            {filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <ItemCard key={item.id} item={item} />
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png" alt="Snorlax" style={{width: '150px', filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.1))'}} />
                <h3 style={{fontSize: '1.8rem', color: '#4a4a4a', marginTop: '1rem'}}>Snorlax is blocking the path!</h3>
                <p style={{fontSize: '1.1rem'}}>No items found matching your search. Try using the PokéFlute (clear filters).</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
