import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNavbar from './admin-navbar';
import { Calendar, Clock, MapPin, AlignLeft, Image as ImageIcon, Users, Tag, DollarSign } from 'lucide-react';
import { createEvent } from '../../services/eventService';
import { getAdminProfile } from '../../services/authService';

const AdminCreateEvent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    capacity: '',
    status: 'Published',
    banner: '',
    eventType: 'Free',
    price: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [adminName, setAdminName] = useState('System Admin');

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await getAdminProfile();
        if (res.data) {
          setAdminName(res.data.name || 'System Admin');
        }
      } catch (err) {
        console.error("Error fetching admin profile:", err);
      }
    };
    fetchAdmin();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage('');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, banner: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    
    try {
      const res = await createEvent(formData);
      if (res.data) {
        setMessage('Successfully created event!');
        // Redirect after a short delay to allow the user to see the success message
        setTimeout(() => {
          navigate('/admin-manage-events');
        }, 1500);
      }
    } catch (error) {
      console.error(error);
      setMessage('Failed to create event. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-layout">
      {/* Reusable Sidebar */}
      <AdminNavbar />

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header">
          <div className="header-title">
            <h1>Create New Event</h1>
          </div>
          <div className="admin-profile">
            <div className="avatar admin-avatar">{adminName.charAt(0).toUpperCase()}</div>
            <span>{adminName}</span>
          </div>
        </header>

        <section className="admin-content">
          <div className="create-event-card">
            <p className="subtitle">Fill out the details below to publish a new event.</p>
            {message && (
              <div className={`status-message ${message.includes('Success') ? 'success' : 'error'}`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="event-form">
              <div className="form-row">
                <div className="form-group full-width">
                  <label>Event Title</label>
                  <input 
                    type="text" 
                    name="title" 
                    placeholder="e.g. Annual Tech Symposium 2026"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label><Calendar size={16} /> Date</label>
                  <input 
                    type="date" 
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label><Clock size={16} /> Time</label>
                  <input 
                    type="time" 
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label><MapPin size={16} /> Location</label>
                  <input 
                    type="text" 
                    name="location"
                    placeholder="e.g. Grand Convention Center or Online Link"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label><AlignLeft size={16} /> Description</label>
                  <textarea 
                    name="description"
                    rows="5"
                    placeholder="Provide detailed information about the event..."
                    value={formData.description}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
              </div>
               <div className="form-row">
                <div className="form-group half-width">
                  <label><DollarSign size={16} /> Event Type</label>
                  <div className="select-wrapper">
                    <select 
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      className="styled-select"
                    >
                      <option value="Free">Free</option>
                      <option value="Paid">Paid</option>
                    </select>
                  </div>
                </div>
                {formData.eventType === 'Paid' && (
                  <div className="form-group half-width">
                    <label><DollarSign size={16} /> Entry Fee (₹)</label>
                    <input 
                      type="number" 
                      name="price"
                      placeholder="e.g. 299"
                      value={formData.price}
                      onChange={handleChange}
                      required
                    />
                  </div>
                )}
              </div>
              <div className="form-row">
                <div className="form-group third-width">
                  <label><Users size={16} /> Max Capacity</label>
                  <input 
                    type="number" 
                    name="capacity"
                    placeholder="e.g. 500"
                    value={formData.capacity}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group third-width">
                  <label><Tag size={16} /> Status</label>
                  <div className="select-wrapper">
                    <select 
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="styled-select"
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
                <div className="form-group third-width upload-group">
                  <label><ImageIcon size={16} /> Event Banner</label>
                  <label className="upload-area">
                    <input 
                      type="file" 
                      accept="image/*" 
                      style={{ display: 'none' }} 
                      onChange={handleImageUpload} 
                    />
                    {formData.banner ? (
                       <img src={formData.banner} alt="Event Preview" className="upload-preview" />
                    ) : (
                       <span>Click to upload image</span>
                    )}
                  </label>
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-btn">Cancel</button>
                <button type="submit" className="publish-btn" disabled={isLoading}>
                  {isLoading ? 'Publishing...' : 'Publish Event'}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <style>{`
        .admin-layout {
          display: flex;
          min-height: 100vh;
          width: 100vw;
          background: var(--admin-bg-gradient);
          color: var(--admin-text-main);
          transition: background 0.3s, color 0.3s;
        }

        .admin-main {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
        }

        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 3rem;
          background: var(--admin-header-bg);
          border-bottom: 1px solid var(--admin-border);
          transition: background 0.3s, border-color 0.3s;
        }

        .header-title h1 {
          font-size: 1.5rem;
          margin: 0;
          color: var(--admin-text-main);
        }

        .admin-profile {
          display: flex;
          align-items: center;
          gap: 1rem;
          cursor: pointer;
          color: var(--admin-text-main);
        }

        .admin-avatar {
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
        }

        .admin-content {
          padding: 3rem;
          max-width: 1000px;
          width: 100%;
          margin: 0 auto;
        }

        .create-event-card {
          background: var(--admin-card-bg);
          border: 1px solid var(--admin-border);
          border-radius: 16px;
          padding: 2.5rem;
          transition: background 0.3s, border-color 0.3s;
        }

        .subtitle {
          color: var(--admin-text-sub);
          margin-bottom: 2.5rem;
          margin-top: -10px;
        }

        .event-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .status-message {
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1.5rem;
          font-weight: 500;
        }
        .status-message.success {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }
        .status-message.error {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.2);
        }

        .form-row {
          display: flex;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .full-width {
          width: 100%;
        }

        .half-width {
          flex: 0 0 calc(50% - 0.75rem);
        }

        .third-width {
          flex: 0 0 calc(33.33% - 1rem);
        }

        .form-group label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.6rem;
          color: var(--admin-text-main);
          font-size: 0.95rem;
          font-weight: 500;
        }

        .form-group input,
        .form-group textarea,
        .styled-select {
          background: var(--admin-bg);
          border: 1px solid var(--admin-border);
          border-radius: 10px;
          padding: 1rem;
          color: var(--admin-text-main);
          font-family: inherit;
          font-size: 1rem;
          transition: all 0.3s;
          width: 100%;
        }

        .styled-select {
          appearance: none;
          cursor: pointer;
        }

        .select-wrapper {
          position: relative;
        }

        .select-wrapper::after {
          content: '▼';
          position: absolute;
          right: 1.2rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--admin-text-sub);
          pointer-events: none;
          font-size: 0.8rem;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .styled-select:focus {
          outline: none;
          border-color: var(--admin-accent);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
        }

        .upload-area {
          background: rgba(59, 130, 246, 0.05);
          border: 2px dashed var(--admin-border);
          border-radius: 10px;
          height: 100%;
          min-height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--admin-accent);
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.3s;
          overflow: hidden;
        }

        .upload-preview {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .upload-area:hover {
          background: rgba(59, 130, 246, 0.1);
          border-color: var(--admin-accent);
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid var(--admin-border);
        }

        .cancel-btn, .publish-btn {
          padding: 0.8rem 2rem;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .cancel-btn {
          background: transparent;
          border: 1px solid var(--admin-border);
          color: var(--admin-text-sub);
        }

        .cancel-btn:hover {
          background: rgba(59, 130, 246, 0.05);
          color: var(--admin-text-main);
          border-color: var(--admin-accent);
        }

        .publish-btn {
          background: var(--admin-accent);
          border: none;
          color: white;
          box-shadow: 0 4px 14px rgba(59, 130, 246, 0.4);
        }

        .publish-btn:hover {
          transform: translateY(-2px);
          filter: brightness(1.1);
        }
      `}</style>
    </div>
  );
};

// Extracted small internal icon to avoid massive lucide import footprint if undesired on top
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>;

export default AdminCreateEvent;
