import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut, Settings, Activity, PlusSquare, List, Bell } from 'lucide-react';

const AdminNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Apply theme on load and whenever it changes in localStorage
    const savedTheme = localStorage.getItem('adminTheme') || 'default';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const handleLogout = () => {
    // Perform any logout logic here
    navigate('/admin-login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <h2>EventSphere <span className="badge">Admin</span></h2>
        </div>
        <nav className="sidebar-nav">
          <a 
            href="#" 
            className={`nav-item ${isActive('/admin-dashboard') ? 'active' : ''}`} 
            onClick={() => navigate('/admin-dashboard')}
          >
            <Activity size={20} />
            <span>Overview</span>
          </a>
          <a 
            href="#" 
            className={`nav-item ${isActive('/admin-create-event') ? 'active' : ''}`} 
            onClick={() => navigate('/admin-create-event')}
          >
            <PlusSquare size={20} />
            <span>Create Event</span>
          </a>
          <a 
            href="#" 
            className={`nav-item ${isActive('/admin-manage-events') || location.pathname.includes('/admin/event-details') || location.pathname.includes('/admin/edit-event') || location.pathname.includes('/admin/registration-status') ? 'active' : ''}`} 
            onClick={() => navigate('/admin-manage-events')}
          >
            <List size={20} />
            <span>Manage Events</span>
          </a>
          <a 
            href="#" 
            className={`nav-item ${isActive('/admin-notification') ? 'active' : ''}`} 
            onClick={() => navigate('/admin-notification')}
          >
            <Bell size={20} />
            <span>Notifications</span>
          </a>
          <a 
            href="#" 
            className={`nav-item ${isActive('/admin-settings') ? 'active' : ''}`} 
            onClick={() => navigate('/admin-settings')}
          >
            <Settings size={20} />
            <span>Settings</span>
          </a>
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <style>{`
        /* Sidebar */
        .admin-sidebar {
          width: 260px;
          background: var(--admin-sidebar-bg);
          border-right: 1px solid var(--admin-border);
          display: flex;
          flex-direction: column;
          padding: 2rem 0;
          position: sticky;
          top: 0;
          height: 100vh;
          transition: background 0.3s, border-color 0.3s;
        }

        .sidebar-header {
          padding: 0 2rem;
          margin-bottom: 3rem;
        }

        .sidebar-header h2 {
          font-family: 'Outfit', sans-serif;
          font-size: 1.5rem;
          color: var(--admin-text-main);
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .badge {
          background: #3b82f6;
          color: white;
          font-size: 0.7rem;
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          text-transform: uppercase;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          padding: 0 1rem;
          flex-grow: 1;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.5rem;
          border-radius: 12px;
          color: var(--admin-text-sub);
          transition: all 0.3s;
          text-decoration: none;
        }

        .nav-item:hover {
          background: rgba(59, 130, 246, 0.05);
          color: var(--admin-text-main);
        }

        .nav-item.active {
          color: var(--admin-accent);
        }

        .sidebar-footer {
          padding: 0 2rem;
        }

        .logout-btn {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: none;
          border: none;
          color: #ef4444;
          cursor: pointer;
          font-size: 1rem;
          padding: 0.5rem 0;
          transition: opacity 0.3s;
        }

        .logout-btn:hover {
          opacity: 0.8;
        }
      `}</style>
    </>
  );
};

export default AdminNavbar;
