import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import ReportModal from './ReportModal';
import MatchNotification from './MatchNotification'; // If we want to show it globally

const Layout = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [foundMatches, setFoundMatches] = useState(null);
  const navigate = useNavigate();

  const handleGlobalAdd = async (formData) => {
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        data.append(key, formData[key]);
      });

      const res = await fetch('http://localhost:5000/api/clues', {
        method: 'POST',
        body: data
      });
      const json = await res.json();
      if (json.data) {
        setIsModalOpen(false);
        if (json.matches && json.matches.length > 0) {
          setFoundMatches(json.matches);
        } else {
          alert('Item successfully logged to the database!');
        }
        
        // If we are not on dashboard, redirect there to see it
        if (window.location.pathname !== '/dashboard') {
          navigate('/dashboard');
        } else {
          // If we are on dashboard, refresh the page to fetch new items
          window.location.reload();
        }
      }
    } catch (err) {
      console.error('Error reporting item:', err);
    }
  };

  return (
    <div className="app-container">
      <Navbar onAddClick={() => setIsModalOpen(true)} />
      
      {/* Nested routes will render here */}
      <Outlet />
      
      {isModalOpen && (
        <ReportModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSubmit={handleGlobalAdd} 
        />
      )}

      {/* Global match notification */}
      <MatchNotification matches={foundMatches} onClose={() => setFoundMatches(null)} />
    </div>
  );
};

export default Layout;
