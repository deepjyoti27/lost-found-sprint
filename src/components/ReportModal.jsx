import React, { useState } from 'react';
import { X, Upload, MapPin } from 'lucide-react';
import './ReportModal.css';

const ReportModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'lost',
    category: 'Electronics',
    location: '',
    contact: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [imageFile, setImageFile] = useState(null);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...formData };
    if (imageFile) {
      data.image = imageFile;
    }
    onSubmit(data);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel animate-fade-in">
        <div className="modal-header">
          <h2>Report a Clue</h2>
          <button className="btn-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="report-form">
          <div className="form-group-row">
            <div className="form-group">
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleChange} className="input-control">
                <option value="lost">Lost Property</option>
                <option value="found">Found Anomaly</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className="input-control">
                <option value="Electronics">Electronics</option>
                <option value="Accessories">Accessories</option>
                <option value="Clothing">Clothing</option>
                <option value="ID Cards">ID Cards</option>
                <option value="Keys/Wallets">Keys/Wallets</option>
                <option value="Others">Others</option>
              </select>
            </div>
          </div>
          
          <div className="form-group">
            <label>Item Name / Clue Title</label>
            <input 
              type="text" 
              name="title" 
              value={formData.title} 
              onChange={handleChange} 
              className="input-control"
              placeholder="e.g. Neon Cyberdeck"
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Description (Details)</label>
            <textarea 
              name="description" 
              value={formData.description} 
              onChange={handleChange} 
              className="input-control"
              placeholder="Provide exact details, serial numbers, colors..."
              rows="2"
              required 
            ></textarea>
          </div>
          
          <div className="form-group-row">
            <div className="form-group">
              <label>Location (Sector)</label>
              <div style={{display: 'flex', gap: '0.5rem'}}>
                <input 
                  type="text" 
                  name="location" 
                  value={formData.location} 
                  onChange={handleChange} 
                  className="input-control"
                  placeholder="e.g. Sector 4 Library"
                  required 
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>Date Logged</label>
              <input 
                type="date" 
                name="date" 
                value={formData.date} 
                onChange={handleChange} 
                className="input-control"
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Upload Image Evidence</label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageChange} 
              className="input-control"
            />
          </div>
          
          <div className="form-group">
            <label>Contact Ping (Email/Comm)</label>
            <input 
              type="text" 
              name="contact" 
              value={formData.contact} 
              onChange={handleChange} 
              className="input-control"
              placeholder="Agent handle or email..."
              required 
            />
          </div>
          
          <div className="form-actions">
            <button type="button" className="btn-outline" onClick={onClose}>Abort</button>
            <button type="submit" className="btn-primary">Submit to Matrix</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportModal;
