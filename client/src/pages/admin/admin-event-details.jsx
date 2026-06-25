import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Users, Tag, ArrowLeft, Edit, Trash2, DollarSign } from 'lucide-react';
import AdminNavbar from './admin-navbar';
import { getEventById, deleteEvent } from '../../services/eventService';
import { getEventRegistrations, getEventPaidRegistrations } from '../../services/registrationService';

const AdminEventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [regCount, setRegCount] = useState(0);

  useEffect(() => {
    const fetchEventData = async () => {
      try {
        const [eventRes, freeRes, paidRes] = await Promise.all([
          getEventById(id),
          getEventRegistrations(id),
          getEventPaidRegistrations(id)
        ]);
        
        if (eventRes.data) {
          setEvent(eventRes.data);
        } else {
          setError("Event not found");
        }

        const total = (freeRes.data?.length || 0) + (paidRes.data?.length || 0);
        setRegCount(total);
      } catch (err) {
        console.error("Error fetching event details:", err);
        setError("Failed to load event details");
      } finally {
        setIsLoading(false);
      }
    };
    fetchEventData();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await deleteEvent(id);
        alert("Event deleted successfully");
        navigate('/admin-manage-events');
      } catch (err) {
        console.error("Error deleting event:", err);
        alert("Failed to delete event");
      }
    }
  };

  if (isLoading) {
    return (
      <div className="admin-layout">
        <AdminNavbar />
        <main className="admin-main">
          <div className="loading-state">Loading event details...</div>
        </main>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="admin-layout">
        <AdminNavbar />
        <main className="admin-main">
          <div className="error-state">
            <h2>Error</h2>
            <p>{error || "Event not found"}</p>
            <button onClick={() => navigate(-1)} className="back-btn">Go Back</button>
          </div>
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
            <button onClick={() => navigate(-1)} className="icon-btn back-nav">
              <ArrowLeft size={20} />
            </button>
            <div className="header-title">
              <h1>Event Details</h1>
            </div>
          </div>
          <div className="header-actions">
            <button className="action-btn edit-btn" onClick={() => navigate(`/admin/edit-event/${id}`)}>
              <Edit size={18} /> Edit Event
            </button>
            <button className="action-btn delete-btn" onClick={handleDelete}>
              <Trash2 size={18} /> Delete
            </button>
          </div>
        </header>

        <section className="event-details-content">
          <div className="details-container">
            <div className="details-main-grid">
              <div className="details-left">
                {event.banner && (
                  <div className="event-hero-banner">
                    <img src={event.banner} alt={event.title} />
                  </div>
                )}
                
                <div className="details-card main-info">
                  <div className="status-badge" data-status={event.status}>
                    {event.status || 'Published'}
                  </div>
                  <h2 className="event-detail-title">{event.title}</h2>
                  <p className="event-description">{event.description}</p>
                </div>
              </div>

              <div className="details-right">
                <div className="details-card info-grid-card">
                  <h3>Event Information</h3>
                  <div className="info-item">
                    <Calendar className="info-icon" size={20} />
                    <div>
                      <span className="info-label">Date</span>
                      <span className="info-value">{event.date}</span>
                    </div>
                  </div>
                  <div className="info-item">
                    <Clock className="info-icon" size={20} />
                    <div>
                      <span className="info-label">Time</span>
                      <span className="info-value">{event.time}</span>
                    </div>
                  </div>
                  <div className="info-item">
                    <MapPin className="info-icon" size={20} />
                    <div>
                      <span className="info-label">Location</span>
                      <span className="info-value">{event.location}</span>
                    </div>
                  </div>
                  <div className="info-item">
                    <Users className="info-icon" size={20} />
                    <div>
                      <span className="info-label">Max Capacity</span>
                      <span className="info-value">{event.capacity} people</span>
                    </div>
                  </div>
                  <div className="info-item">
                    <DollarSign className="info-icon" size={20} />
                    <div>
                      <span className="info-label">Entry Fee</span>
                      <span className="info-value">
                        {event.eventType === 'Paid' ? `₹${event.price}` : 'Free Entry'}
                      </span>
                    </div>
                  </div>
                </div>

                <div 
                  className="details-card attendee-quick-stats clickable-card"
                  onClick={() => navigate(`/admin/registration-status/${id}`)}
                >
                  <h3>Registration Status</h3>
                  <div className="progress-container">
                    <div className="progress-bar-bg">
                      <div 
                        className="progress-bar-fill" 
                        style={{ width: `${Math.min((regCount / (event.capacity || 1)) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <div className="progress-labels">
                      <span>{regCount} Registered</span>
                      <span>{event.capacity} Capacity</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style>{`
        .admin-layout {
          display: flex;
          min-height: 100vh;
          background: var(--admin-bg-gradient);
          color: var(--admin-text-main);
          transition: background 0.3s, color 0.3s;
        }

        .admin-main {
          flex: 1;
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
          position: sticky;
          top: 0;
          z-index: 10;
          transition: background 0.3s, border-color 0.3s;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .header-title h1 {
          font-size: 1.5rem;
          margin: 0;
          color: var(--admin-text-main);
        }

        .back-nav {
          background: var(--admin-bg);
          color: var(--admin-text-main);
          border: 1px solid var(--admin-border);
          padding: 0.6rem;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .back-nav:hover {
          background: rgba(59, 130, 246, 0.05);
          color: var(--admin-accent);
          border-color: var(--admin-accent);
        }

        .header-actions {
          display: flex;
          gap: 1rem;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.7rem 1.5rem;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          border: none;
        }

        .edit-btn {
          background: var(--admin-accent);
          color: white;
        }
        .edit-btn:hover { background: var(--admin-accent-hover); }

        .delete-btn {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.2);
        }
        .delete-btn:hover { background: rgba(239, 68, 68, 0.2); }

        .event-details-content {
          padding: 2.5rem 3rem;
        }

        .details-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .details-main-grid {
          display: grid;
          grid-template-columns: 1.8fr 1fr;
          gap: 2rem;
        }

        .details-card {
          background: var(--admin-card-bg);
          border: 1px solid var(--admin-border);
          border-radius: 16px;
          padding: 2rem;
          margin-bottom: 2rem;
          transition: background 0.3s, border-color 0.3s;
        }

        .event-hero-banner {
          width: 100%;
          height: 350px;
          border-radius: 16px;
          overflow: hidden;
          margin-bottom: 2rem;
          border: 1px solid var(--admin-border);
        }

        .event-hero-banner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .status-badge {
          display: inline-block;
          padding: 0.4rem 1rem;
          border-radius: 30px;
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
        }

        .status-badge[data-status="Published"] {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .status-badge[data-status="Draft"] {
          background: rgba(245, 158, 11, 0.1);
          color: #f59e0b;
          border: 1px solid rgba(245, 158, 11, 0.2);
        }

        .status-badge[data-status="Cancelled"] {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.2);
        }

        .event-detail-title {
          font-size: 2.2rem;
          margin: 0 0 1.5rem 0;
          color: var(--admin-text-main);
        }

        .event-description {
          color: var(--admin-text-sub);
          line-height: 1.8;
          font-size: 1.1rem;
          white-space: pre-wrap;
        }

        .info-grid-card h3, .attendee-quick-stats h3 {
          margin: 0 0 1.5rem 0;
          font-size: 1.2rem;
          color: var(--admin-text-main);
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--admin-border);
        }

        .info-item {
          display: flex;
          align-items: flex-start;
          gap: 1.2rem;
          margin-bottom: 1.5rem;
        }

        .info-icon {
          color: var(--admin-accent);
          margin-top: 0.2rem;
        }

        .info-label {
          display: block;
          font-size: 0.85rem;
          color: var(--admin-text-sub);
          margin-bottom: 0.2rem;
          text-transform: uppercase;
          letter-spacing: 0.05rem;
        }

        .info-value {
          font-size: 1.05rem;
          font-weight: 500;
          color: var(--admin-text-main);
        }

        .progress-bar-bg {
          height: 10px;
          background: var(--admin-bg);
          border-radius: 5px;
          margin-bottom: 0.8rem;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #3b82f6, #60a5fa);
          border-radius: 5px;
        }

        .progress-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          color: var(--admin-text-sub);
        }

        .loading-state, .error-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          padding: 5rem;
          text-align: center;
        }

        .clickable-card {
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .clickable-card:hover {
          transform: translateY(-5px);
          border-color: var(--admin-accent) !important;
          box-shadow: 0 10px 25px -5px rgba(59, 130, 246, 0.2);
        }

        .clickable-card::after {
          content: '→ View List';
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          font-size: 0.8rem;
          color: var(--admin-accent);
          opacity: 0;
          transition: all 0.3s;
        }

        .clickable-card:hover::after {
          opacity: 1;
        }

        @media (max-width: 1024px) {
          .details-main-grid {
            grid-template-columns: 1fr;
          }
          .details-right {
            order: -1;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminEventDetails;
