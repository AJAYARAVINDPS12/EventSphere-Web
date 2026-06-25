import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, ShieldAlert, Calendar } from 'lucide-react';
import AdminNavbar from './admin-navbar';
import { getAllEvents } from '../../services/eventService';
import { getAllUsers, getAdminProfile } from '../../services/authService';
import { getAllRegistrationCounts } from '../../services/registrationService';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [totalEvents, setTotalEvents] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [registeredUsers, setRegisteredUsers] = useState(0);
  const [recentEvents, setRecentEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [adminName, setAdminName] = useState('System Admin');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const eventsRes = await getAllEvents();
        if (eventsRes.data) {
          setTotalEvents(eventsRes.data.length);
          setRecentEvents(eventsRes.data.slice(-2).reverse());
        }

        const usersRes = await getAllUsers();
        if (usersRes.data) {
          setTotalUsers(usersRes.data.length);
        }

        const registrationCountsRes = await getAllRegistrationCounts();
        if (registrationCountsRes.data) {
          setRegisteredUsers(registrationCountsRes.data.total);
        }

        const adminProfileRes = await getAdminProfile();
        if (adminProfileRes.data) {
          setAdminName(adminProfileRes.data.name || 'System Admin');
        }
      } catch (err) {
        console.error("Dashboard data fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };
    
    // Initial fetch
    fetchData();

    // Setup live polling every 5 seconds for real-time dashboard stats
    const intervalId = setInterval(fetchData, 5000);

    // Cleanup interval when component unmounts
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="admin-layout">
      {/* Sidebar Component */}
      <AdminNavbar />

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header">
          <div className="header-title">
            <h1>Admin Control Panel</h1>
          </div>
          <div className="admin-profile">
            <div className="avatar admin-avatar">{adminName.charAt(0).toUpperCase()}</div>
            <span>{adminName}</span>
          </div>
        </header>

        <section className="admin-content">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Users</h3>
              <p className="stat-number">{isLoading ? '...' : totalUsers}</p>
              <span className="stat-change">Platform Accounts</span>
            </div>
            <div className="stat-card">
              <h3>Registered Users</h3>
              <p className="stat-number">{isLoading ? '...' : registeredUsers}</p>
              <span className="stat-change positive">Registered</span>
            </div>
            <div className="stat-card">
              <h3>Active Events</h3>
              <p className="stat-number">{isLoading ? '...' : totalEvents}</p>
              <span className="stat-change positive">Events running</span>
            </div>
            <div className="stat-card">
              <h3>System Status</h3>
              <p className="stat-number" style={{ color: '#10b981' }}>Operational</p>
              <span className="stat-change">All systems running smoothly</span>
            </div>
          </div>

          <div className="recent-activity">
            <h2>Recent System Activity</h2>
            <div className="activity-list">
              {recentEvents.map((event, index) => (
                <div 
                  className="activity-item clickable" 
                  key={index}
                  onClick={() => navigate(`/admin/event-details/${event.id}`)}
                >
                  <div className="activity-icon purple"><Calendar size={16} /></div>
                  <div className="activity-details">
                    <h4>{event.title}</h4>
                    <p>Scheduled for {event.date || 'upcoming date'}</p>
                  </div>
                  <span className="activity-time">Live update</span>
                </div>
              ))}
              {recentEvents.length === 0 && !isLoading && (
                 <div className="activity-item">
                 <div className="activity-icon purple"><ShieldAlert size={16} /></div>
                 <div className="activity-details">
                   <h4>System Notice</h4>
                   <p>No recent events found in database.</p>
                 </div>
               </div>
              )}
            </div>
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

        /* Main Content */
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
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .stat-card {
          background: var(--admin-card-bg);
          border: 1px solid var(--admin-border);
          border-radius: 16px;
          padding: 2rem;
          transition: transform 0.3s, background 0.3s, border-color 0.3s;
        }

        .stat-card:hover {
          transform: translateY(-5px);
        }

        .stat-card h3 {
          font-size: 1rem;
          color: var(--admin-text-sub);
          font-weight: 500;
          margin-bottom: 1rem;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--admin-text-main);
          margin: 0 0 0.5rem 0;
        }

        .stat-change {
          font-size: 0.9rem;
          color: var(--admin-text-sub);
        }

        .stat-change.positive {
          color: #10b981;
        }

        .recent-activity h2 {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
          color: var(--admin-text-main);
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .activity-item {
          display: flex;
          align-items: center;
          background: var(--admin-card-bg);
          border: 1px solid var(--admin-border);
          border-radius: 12px;
          padding: 1.5rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .activity-item:hover {
          background: rgba(59, 130, 246, 0.05);
          transform: translateX(8px);
          border-color: var(--admin-accent);
        }

        .activity-icon {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 1.5rem;
        }

        .activity-icon.blue { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }
        .activity-icon.purple { background: rgba(168, 85, 247, 0.1); color: #a855f7; }

        .activity-details {
          flex-grow: 1;
        }

        .activity-details h4 {
          margin: 0 0 0.25rem 0;
          font-size: 1.1rem;
          color: var(--admin-text-main);
        }

        .activity-details p {
          margin: 0;
          color: var(--admin-text-sub);
          font-size: 0.9rem;
        }

        .activity-time {
          color: var(--admin-text-sub);
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
