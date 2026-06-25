import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNavbar from './admin-navbar';
import { Calendar, Search, Edit2, Trash2, MoreVertical, Filter, Users } from 'lucide-react';
import { getAllEvents, deleteEvent } from '../../services/eventService';
import { getAdminProfile } from '../../services/authService';

const AdminManageEvents = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All'); // 'All', 'Free', 'Paid'
  const [sortBy, setSortBy] = useState('None'); // 'None', 'AZ'
  const [adminName, setAdminName] = useState('System Admin');

  const fetchData = async () => {
    try {
      const [eventsRes, adminRes] = await Promise.all([
        getAllEvents(),
        getAdminProfile()
      ]);
      
      if (eventsRes.data) {
        setEvents(eventsRes.data);
      }
      
      if (adminRes.data) {
        setAdminName(adminRes.data.name || 'System Admin');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await deleteEvent(id);
        setEvents(events.filter(event => event.id !== id));
      } catch (error) {
        console.error("Failed to delete the event.", error);
      }
    }
  };

  const filteredEvents = events
    .filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'All' || event.eventType === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === 'AZ') {
        return a.title.localeCompare(b.title);
      }
      return 0; // Maintain original order if no sort
    });

  return (
    <div className="admin-layout">
      <AdminNavbar />

      <main className="admin-main">
        <header className="admin-header">
          <div className="header-title">
            <h1>Manage Events</h1>
          </div>
          <div className="admin-profile">
            <div className="avatar admin-avatar">{adminName.charAt(0).toUpperCase()}</div>
            <span>{adminName}</span>
          </div>
        </header>

        <section className="admin-content">
          <div className="manage-header">
            <div className="search-box">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search by title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-sort-bar">
              <div className="filter-group">
                <button
                  className={`filter-pill ${filterType === 'All' ? 'active' : ''}`}
                  onClick={() => setFilterType('All')}
                >All</button>
                <button
                  className={`filter-pill ${filterType === 'Free' ? 'active' : ''}`}
                  onClick={() => setFilterType('Free')}
                >Free</button>
                <button
                  className={`filter-pill ${filterType === 'Paid' ? 'active' : ''}`}
                  onClick={() => setFilterType('Paid')}
                >Paid</button>
              </div>

              <div className="divider"></div>

              <button
                className={`sort-toggle ${sortBy === 'AZ' ? 'active' : ''}`}
                onClick={() => setSortBy(prev => prev === 'None' ? 'AZ' : 'None')}
              >
                <Users size={16} /> {/* Placeholder icon for sort visualization if alphabet not in lucide short list */}
                A - Z
              </button>
            </div>
          </div>

          <div className="events-table-container">
            <table className="events-table">
              <thead>
                <tr>
                  <th>Event Details</th>
                  <th>Date</th>
                  <th>Location</th>
                  <th>Type</th>
                  <th>Capacity</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map((event) => (
                  <tr
                    key={event.id}
                    className="clickable-row"
                    onClick={() => navigate(`/admin/event-details/${event.id}`)}
                  >
                    <td>
                      <div className="event-info">
                        <div className="event-icon">
                          <Calendar size={18} />
                        </div>
                        <span className="event-title">{event.title}</span>
                      </div>
                    </td>
                    <td>{event.date}</td>
                    <td><span className="truncate">{event.location}</span></td>
                    <td>
                      <span className={`type-label ${event.eventType?.toLowerCase()}`}>
                        {event.eventType || 'Free'}
                      </span>
                    </td>
                    <td>{event.capacity}</td>
                    <td>
                      <span className={`status-badge ${(event.status || 'Published').toLowerCase()}`}>
                        {event.status || 'Published'}
                      </span>
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <div className="action-buttons">
                        <button
                          className="action-btn edit-btn"
                          title="Edit"
                          onClick={() => navigate(`/admin/edit-event/${event.id}`)}
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          className="action-btn delete-btn"
                          title="Delete"
                          onClick={() => handleDelete(event.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredEvents.length === 0 && (
                  <tr>
                    <td colSpan="7" className="empty-state">
                      {isLoading ? 'Loading events...' : 'No events found.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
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
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
        }

        .manage-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .search-box {
          position: relative;
          flex-grow: 1;
          max-width: 400px;
        }

        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--admin-text-sub);
        }

        .search-box input {
          width: 100%;
          background: var(--admin-bg);
          border: 1px solid var(--admin-border);
          padding: 0.8rem 1rem 0.8rem 2.8rem;
          border-radius: 10px;
          color: var(--admin-text-main);
          font-size: 0.95rem;
          transition: background 0.3s, border-color 0.3s;
        }

        .search-box input:focus {
          outline: none;
          border-color: var(--admin-accent);
        }

        .filter-sort-bar {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          background: var(--admin-bg);
          padding: 0.5rem 1rem;
          border-radius: 12px;
          border: 1px solid var(--admin-border);
          transition: background 0.3s, border-color 0.3s;
        }

        .filter-pill {
          background: transparent;
          border: 1px solid transparent;
          color: var(--admin-text-sub);
          padding: 0.4rem 1rem;
          border-radius: 8px;
          cursor: pointer;
          font-size: 0.85rem;
          font-weight: 500;
          transition: all 0.2s;
        }

        .filter-pill:hover {
          color: var(--admin-text-main);
          background: rgba(59, 130, 246, 0.05);
        }

        .filter-pill.active {
          background: rgba(59, 130, 246, 0.1);
          color: var(--admin-accent);
          border-color: rgba(59, 130, 246, 0.2);
        }

        .divider {
          width: 1px;
          height: 24px;
          background: var(--admin-border);
        }

        .sort-toggle {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: transparent;
          border: 1px solid transparent;
          color: var(--admin-text-sub);
          padding: 0.4rem 1rem;
          border-radius: 8px;
          cursor: pointer;
          font-size: 0.85rem;
          font-weight: 500;
          transition: all 0.2s;
        }

        .sort-toggle.active {
          color: #10b981;
          background: rgba(16, 185, 129, 0.05);
        }

        .type-label {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.2rem 0.6rem;
          border-radius: 6px;
          text-transform: uppercase;
        }

        .type-label.free {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }

        .type-label.paid {
          background: rgba(59, 130, 246, 0.1);
          color: #3b82f6;
        }

        .events-table-container {
          background: var(--admin-bg);
          border: 1px solid var(--admin-border);
          border-radius: 12px;
          overflow: hidden;
          transition: background 0.3s, border-color 0.3s;
        }

        .events-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .events-table th {
          background: rgba(15, 23, 42, 0.02);
          padding: 1.2rem 1.5rem;
          font-weight: 500;
          color: var(--admin-text-sub);
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid var(--admin-border);
        }

        .events-table td {
          padding: 1.2rem 1.5rem;
          border-bottom: 1px solid var(--admin-border);
          color: var(--admin-text-main);
          transition: border-color 0.3s, color 0.3s;
        }

        .events-table tr:last-child td {
          border-bottom: none;
        }

        .events-table tbody tr {
          transition: background 0.2s;
        }

        .clickable-row {
          cursor: pointer;
        }

        .events-table tbody tr.clickable-row:hover {
          background: rgba(59, 130, 246, 0.05);
        }

        .event-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .event-icon {
          background: rgba(59, 130, 246, 0.1);
          color: #3b82f6;
          padding: 0.5rem;
          border-radius: 8px;
          display: flex;
        }

        .event-title {
          font-weight: 500;
          color: var(--admin-text-main);
        }

        .truncate {
          display: inline-block;
          max-width: 150px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          vertical-align: middle;
        }

        .status-badge {
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .status-badge.published {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .status-badge.draft {
          background: rgba(245, 158, 11, 0.1);
          color: #f59e0b;
          border: 1px solid rgba(245, 158, 11, 0.2);
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          background: transparent;
          border: none;
          color: var(--admin-text-sub);
          cursor: pointer;
          padding: 0.4rem;
          border-radius: 6px;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .action-btn:hover {
          background: rgba(59, 130, 246, 0.05);
          color: var(--admin-text-main);
        }

        .edit-btn:hover { color: #3b82f6; }
        .delete-btn:hover { color: #ef4444; }

        .empty-state {
          text-align: center;
          padding: 3rem !important;
          color: var(--admin-text-sub) !important;
        }
      `}</style>
    </div>
  );
};

export default AdminManageEvents;
