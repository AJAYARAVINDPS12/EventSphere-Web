import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserNavbar from './user-navbar';
import { getAllEvents } from '../../services/eventService';
import { getUserProfile } from '../../services/authService';
import { getUserRegistrations, getUserPaidRegistrations } from '../../services/registrationService';
import { Search } from 'lucide-react';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [enrolledCount, setEnrolledCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const email = localStorage.getItem('userEmail');
        if (email) {
          const profileRes = await getUserProfile(email);
          if (profileRes.data) {
            setUserName(profileRes.data.name);
          }

          // Fetch enrollment counts
          const freeRes = await getUserRegistrations(email);
          const paidRes = await getUserPaidRegistrations(email);
          
          const totalEnrolled = (freeRes.data ? freeRes.data.length : 0) + 
                                (paidRes.data ? paidRes.data.length : 0);
          setEnrolledCount(totalEnrolled);
        }

        const eventsRes = await getAllEvents();
        if (eventsRes.data) setEvents(eventsRes.data);
      } catch (err) {
        console.error("Dashboard data fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredEvents = events.filter(event => 
    event.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-layout">
      <UserNavbar />

      <main className="main-content">
        <header className="top-header">
          <div className="header-brand">
            <span>Student Dashboard</span>
          </div>
          <div className="user-profile" onClick={() => navigate('/user-profile')}>
            <div className="avatar">{userName.charAt(0).toUpperCase()}</div>
            <span>{userName}</span>
          </div>
        </header>

        <section className="dashboard-content">
          <h1 className="welcome-text">Welcome back!</h1>
          <p className="subtitle-text">Here is your upcoming schedule.</p>

          <div className="stats-grid">
            <div className="stat-card">
              <h3>Available Events</h3>
              <p className="stat-number">{events.length}</p>
            </div>
            <div className="stat-card">
              <h3>Enrolled Events</h3>
              <p className="stat-number">{enrolledCount}</p>
            </div>
          </div>

          <div className="recent-events">
            <h2>Recently Added Events</h2>
            
            <div className="dashboard-search">
              <Search size={22} className="search-icon" />
              <input 
                type="text" 
                placeholder="Search events by title..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="event-list">
              {isLoading ? (
                <div className="loading-msg">Refreshing available events...</div>
              ) : filteredEvents.length > 0 ? (
                filteredEvents.slice(0, 3).map((event) => (
                  <div key={event.id || event._id} className="event-item">
                    <div className="event-date">
                      <span className="month">{event.date?.split('-')[1] || 'EVN'}</span>
                      <span className="day">{event.date?.split('-')[2] || '??'}</span>
                    </div>
                    <div className="event-details">
                      <h4>{event.title}</h4>
                      <p>{event.time} - {event.location}</p>
                    </div>
                    <button className="view-btn" onClick={() => navigate(`/user/event-view/${event.id || event._id}`)}>
                      View Details
                    </button>
                  </div>
                ))
              ) : (
                <div className="no-events-placeholder">No events found matching your search.</div>
              )}
            </div>
          </div>
        </section>
      </main>

      <style>{`
        .dashboard-layout {
          display: flex;
          min-height: 100vh;
          width: 100vw;
          background: var(--app-bg);
          color: var(--app-text-main);
          transition: all 0.3s ease;
        }

        /* Main Content Styling */
        .main-content {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          background: var(--app-bg);
        }

        .top-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 3rem;
          border-bottom: 1px solid var(--app-border);
          background: var(--app-card-bg);
          position: sticky;
          top: 0;
          z-index: 10;
          transition: background 0.3s, border-color 0.3s;
        }

        .header-brand { font-size: 1.1rem; font-weight: 600; color: var(--app-text-sub); }

        .dashboard-search {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: var(--app-card-bg);
          border: 1px solid var(--app-border);
          border-radius: 15px;
          padding: 0.8rem 1.2rem;
          width: 100%;
          max-width: 500px;
          margin-bottom: 3rem;
          transition: all 0.3s;
        }

        .dashboard-search:focus-within {
          border-color: var(--app-accent);
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
        }

        .dashboard-search .search-icon { color: var(--app-text-sub); }

        .dashboard-search input {
          background: transparent;
          border: none;
          color: var(--app-text-main);
          outline: none;
          width: 100%;
          font-size: 1rem;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 1rem;
          cursor: pointer;
          color: var(--app-text-main);
        }

        .avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--app-accent);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 1.2rem;
          color: white;
        }

        .dashboard-content {
          padding: 3rem;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .welcome-text {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          color: var(--app-text-main);
        }

        .subtitle-text {
          color: var(--app-text-sub);
          margin-bottom: 3rem;
          font-size: 1.1rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .stat-card {
          background: var(--app-card-bg);
          border: 1px solid var(--app-border);
          border-radius: 20px;
          padding: 2rem;
          transition: all 0.3s;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          border-color: var(--app-accent);
          box-shadow: 0 10px 20px -10px rgba(16, 185, 129, 0.2);
        }

        .stat-card h3 {
          font-size: 1rem;
          color: var(--app-text-sub);
          font-weight: 500;
          margin-bottom: 1rem;
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 700;
          color: var(--app-text-main);
          margin: 0;
        }

        .recent-events h2 {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--app-border);
          padding-bottom: 1rem;
          color: var(--app-text-main);
        }

        .event-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .event-item {
          display: flex;
          align-items: center;
          background: var(--app-card-bg);
          border: 1px solid var(--app-border);
          border-radius: 16px;
          padding: 1.5rem;
          transition: all 0.3s;
        }

        .event-item:hover {
          background: rgba(16, 185, 129, 0.05);
          border-color: var(--app-accent);
        }

        .event-date {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(16, 185, 129, 0.1);
          border-radius: 12px;
          width: 70px;
          height: 70px;
          margin-right: 1.5rem;
        }

        .event-date .month {
          font-size: 0.8rem;
          color: var(--app-accent);
          font-weight: 600;
          text-transform: uppercase;
        }

        .event-date .day {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--app-text-main);
        }

        .event-details {
          flex-grow: 1;
        }

        .event-details h4 {
          margin: 0 0 0.5rem 0;
          font-size: 1.2rem;
          color: var(--app-text-main);
        }

        .event-details p {
          margin: 0;
          color: var(--app-text-sub);
          font-size: 0.9rem;
        }

        .view-btn {
          background: var(--app-bg);
          border: 1px solid var(--app-border);
          color: var(--app-text-main);
          padding: 0.6rem 1.2rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s;
        }

        .view-btn:hover {
          background: var(--app-accent);
          border-color: var(--app-accent);
          color: white;
        }
      `}</style>
    </div>
  );
};

export default UserDashboard;
