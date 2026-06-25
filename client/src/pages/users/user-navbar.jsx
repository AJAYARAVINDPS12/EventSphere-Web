import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { LogOut, Home, Calendar, CheckCircle, Settings, User as UserIcon, Bell } from 'lucide-react';

const UserNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    // Apply initial theme from appTheme
    const savedTheme = localStorage.getItem('appTheme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const handleLogout = () => {
    // Perform any logout logic here
    localStorage.removeItem('userRole');
    navigate('/user-login');
  };

  const navItems = [
    { name: 'Home', icon: <Home size={20} />, path: '/user-dashboard' },
    { name: 'Available Events', icon: <Calendar size={20} />, path: '/user-event-details' },
    { name: 'Enrolled Events', icon: <CheckCircle size={20} />, path: '/user-enrolled-events' },
    { name: 'Notifications', icon: <Bell size={20} />, path: '/user-notification' },
    { name: 'Profile', icon: <UserIcon size={20} />, path: '/user-profile' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/user-settings' },
  ];

  return (
    <>
      <div className="sidebar-static-spacer"></div>
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>EventSphere</h2>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              to={item.path} 
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <style>{`
        .sidebar-static-spacer {
          width: 250px;
          flex-shrink: 0;
        }

        .sidebar {
          width: 250px;
          background: var(--app-card-bg);
          border-right: 1px solid var(--app-border);
          display: flex;
          flex-direction: column;
          padding: 2rem 0;
          position: fixed;
          top: 0;
          left: 0;
          height: 100vh;
          z-index: 1000;
          transition: background 0.3s, border-color 0.3s;
        }

        .sidebar-header {
          padding: 0 2rem;
          margin-bottom: 3rem;
        }

        .sidebar-header h2 {
          font-family: 'Outfit', sans-serif;
          font-size: 1.8rem;
          background: linear-gradient(135deg, var(--app-text-main) 0%, var(--app-accent) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin: 0;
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
          color: var(--app-text-sub);
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .nav-item:hover {
          background: rgba(16, 185, 129, 0.05);
          color: var(--app-accent);
        }

        .nav-item.active {
          background: rgba(16, 185, 129, 0.1);
          color: var(--app-accent);
          border-left: 3px solid var(--app-accent);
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
          font-weight: 500;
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

export default UserNavbar;
