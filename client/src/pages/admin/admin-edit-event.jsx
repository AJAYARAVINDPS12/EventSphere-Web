import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminNavbar from './admin-navbar';
import { Calendar, Clock, MapPin, AlignLeft, Image as ImageIcon, Users, Tag, ArrowLeft, DollarSign } from 'lucide-react';
import { getEventById, updateEvent } from '../../services/eventService';

const AdminEditEvent = () => {
  const { id } = useParams();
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

  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await getEventById(id);
        if (res.data) {
          setFormData(res.data);
        }
      } catch (error) {
        console.error("Failed to fetch event data:", error);
        setMessage({ text: 'Failed to load event data', type: 'error' });
      } finally {
        setIsLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage({ text: '', type: '' });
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
    setIsUpdating(true);
    setMessage({ text: '', type: '' });
    
    try {
      const res = await updateEvent(id, formData);
      if (res.data) {
        setMessage({ text: 'Successfully updated event!', type: 'success' });
        setTimeout(() => {
          navigate(`/admin/event-details/${id}`, { replace: true });
        }, 1000);
      }
    } catch (error) {
      console.error(error);
      setMessage({ text: 'Failed to update event. Please try again.', type: 'error' });
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="admin-layout">
        <AdminNavbar />
        <main className="admin-main">
          <div className="loading-container">Loading event data...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <AdminNavbar />

      <main className="admin-main">
        <header className="admin-header">
          <div className="header-left">
            <button onClick={() => navigate(-1)} className="back-nav-btn">
              <ArrowLeft size={20} />
            </button>
            <div className="header-title">
              <h1>Edit Event</h1>
            </div>
            <button 
              className="view-reg-btn" 
              onClick={() => navigate(`/admin/registration-status/${id}`)}
              type="button"
            >
              <Users size={16} /> Registration Status
            </button>
          </div>
          <div className="admin-profile">
            <div className="avatar admin-avatar">A</div>
            <span>System Admin</span>
          </div>
        </header>

        <section className="admin-content">
          <div className="form-container card">
            <div className="form-header">
              <h2>Update Event Information</h2>
              <p className="subtitle">Modify the details below to update your event listing.</p>
            </div>

            {message.text && (
              <div className={`status-message ${message.type}`}>
                {message.text}
              </div>
            )}

            <form className="event-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group full-width">
                  <label><Tag size={16} /> Event Title</label>
                  <input 
                    type="text" 
                    name="title"
                    placeholder="e.g. Annual Tech Symposium 2024"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label><Calendar size={16} /> Event Date</label>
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
                       <span>Click to change image</span>
                    )}
                  </label>
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={() => navigate(-1)}>Cancel</button>
                <button type="submit" className="publish-btn" disabled={isUpdating}>
                  {isUpdating ? 'Updating...' : 'Save Changes'}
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

        .header-left {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .back-nav-btn {
          background: var(--admin-bg);
          color: var(--admin-text-main);
          border: 1px solid var(--admin-border);
          padding: 0.6rem;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .back-nav-btn:hover {
          background: rgba(59, 130, 246, 0.05);
          color: var(--admin-accent);
          border-color: var(--admin-accent);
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
          color: var(--admin-text-main);
        }

        .admin-avatar {
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          width: 35px;
          height: 35px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: white;
        }

        .view-reg-btn {
          background: rgba(59, 130, 246, 0.1);
          color: var(--admin-accent);
          border: 1px solid rgba(59, 130, 246, 0.3);
          padding: 0.5rem 1rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-left: 1rem;
          transition: all 0.2s;
        }

        .view-reg-btn:hover {
          background: var(--admin-accent);
          color: white;
        }

        .admin-content {
          padding: 3rem;
          display: flex;
          justify-content: center;
        }

        .form-container {
          max-width: 900px;
          width: 100%;
          background: var(--admin-card-bg);
          border: 1px solid var(--admin-border);
          border-radius: 16px;
          padding: 2.5rem;
          transition: background 0.3s, border-color 0.3s;
        }

        .form-header h2 {
          margin: 0 0 0.5rem 0;
          font-size: 1.8rem;
          color: var(--admin-text-main);
        }

        .subtitle {
          color: var(--admin-text-sub);
          margin-bottom: 2.5rem;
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
          flex: 0 0 100%;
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
          cursor: pointer;
          transition: all 0.2s;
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
        }
        .publish-btn:hover {
          background: var(--admin-accent-hover);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }
        .publish-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .loading-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 300px;
          font-size: 1.2rem;
          color: var(--admin-text-sub);
        }
      `}</style>
    </div>
  );
};

export default AdminEditEvent;
