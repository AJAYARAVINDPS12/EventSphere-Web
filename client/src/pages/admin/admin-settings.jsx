import React, { useState, useEffect } from 'react';
import AdminNavbar from './admin-navbar';
import { Save, Shield, User, Globe } from 'lucide-react';
import { getAdminProfile, updateAdminPassword } from '../../services/authService';

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('adminTheme') || 'default');
  const [adminData, setAdminData] = useState({ name: 'System Administrator', email: 'admin@eventsphere.com' });
  const [securityData, setSecurityData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getAdminProfile();
        if (res.data) {
          setAdminData({ name: res.data.name, email: res.data.email });
        }
      } catch (err) {
        console.error("Failed to fetch admin profile:", err);
      }
    };
    fetchProfile();
  }, []);

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    // Immediate preview
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleSave = async () => {
    if (activeTab === 'profile') {
      setIsSaving(true);
      setTimeout(() => {
        setIsSaving(false);
        alert('Profile Settings saved successfully!');
      }, 1000);
    } else if (activeTab === 'security') {
      if (securityData.newPassword !== securityData.confirmPassword) {
        alert("New password and confirm password do not match!");
        return;
      }
      setIsSaving(true);
      try {
        const res = await updateAdminPassword({
          currentPassword: securityData.currentPassword,
          newPassword: securityData.newPassword
        });
        if (res.data && res.data.message) {
          alert(res.data.message);
          setSecurityData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        }
      } catch (err) {
        alert("Server error. Could not update password.");
        console.error(err);
      } finally {
        setIsSaving(false);
      }
    } else if (activeTab === 'system') {
      setIsSaving(true);
      setTimeout(() => {
        setIsSaving(false);
        localStorage.setItem('adminTheme', theme);
        document.documentElement.setAttribute('data-theme', theme);
        alert('System Preferences saved successfully!');
      }, 500);
    } else {
      setIsSaving(true);
      setTimeout(() => {
        setIsSaving(false);
        alert('Settings saved successfully!');
      }, 1000);
    }
  };

  return (
    <div className="admin-layout">
      {/* Sidebar Component */}
      <AdminNavbar />

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header">
          <div className="header-title">
            <h1>System Settings</h1>
          </div>
          <div className="admin-profile">
            <div className="avatar admin-avatar">{(adminData.name || 'A').charAt(0).toUpperCase()}</div>
            <span>{adminData.name}</span>
          </div>
        </header>

        <section className="settings-content">
          <div className="settings-container">
            {/* Settings Sidebar */}
            <aside className="settings-sidebar">
              <nav className="settings-nav">
                <button
                  className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                  onClick={() => setActiveTab('profile')}
                >
                  <User size={18} /> Profile Settings
                </button>
                <button
                  className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`}
                  onClick={() => setActiveTab('security')}
                >
                  <Shield size={18} /> Security
                </button>
                <button
                  className={`tab-btn ${activeTab === 'system' ? 'active' : ''}`}
                  onClick={() => setActiveTab('system')}
                >
                  <Globe size={18} /> System Preferences
                </button>
              </nav>
            </aside>

            {/* Settings Forms */}
            <div className="settings-forms">
              {activeTab === 'profile' && (
                <div className="settings-pane active">
                  <h2>Admin Profile</h2>
                  <p className="subtitle">Manage your personal admin account details.</p>

                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" value={adminData.name} onChange={(e) => setAdminData({ ...adminData, name: e.target.value })} />
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" value={adminData.email} disabled className="disabled-input" />
                  </div>

                  <div className="form-group">
                    <label>Role</label>
                    <input type="text" defaultValue="Super Admin" disabled className="disabled-input" />
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div className="settings-pane active">
                  <h2>Security Settings</h2>
                  <p className="subtitle">Update your password to keep the platform secure.</p>

                  <div className="form-group">
                    <label>Current Password</label>
                    <input type="password" placeholder="••••••••" value={securityData.currentPassword} onChange={(e) => setSecurityData({ ...securityData, currentPassword: e.target.value })} />
                  </div>

                  <div className="form-group">
                    <label>New Password</label>
                    <input type="password" placeholder="Enter new password" value={securityData.newPassword} onChange={(e) => setSecurityData({ ...securityData, newPassword: e.target.value })} />
                  </div>

                  <div className="form-group">
                    <label>Confirm Password</label>
                    <input type="password" placeholder="Verify new password" value={securityData.confirmPassword} onChange={(e) => setSecurityData({ ...securityData, confirmPassword: e.target.value })} />
                  </div>
                </div>
              )}

              {activeTab === 'system' && (
                <div className="settings-pane active">
                  <h2>System Preferences</h2>
                  <p className="subtitle">Customize the appearance of your admin interface.</p>

                  <div className="form-group">
                    <label>Theme Preference</label>
                    <div className="theme-toggle-group">
                      <button
                        className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
                        onClick={() => handleThemeChange('light')}
                      >
                        Light Theme
                      </button>
                      <button
                        className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
                        onClick={() => handleThemeChange('dark')}
                      >
                        Dark Theme
                      </button>
                      <button
                        className={`theme-btn ${theme === 'default' ? 'active' : ''}`}
                        onClick={() => handleThemeChange('default')}
                      >
                        Default (Light)
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="settings-actions">
                <button className="save-btn" onClick={handleSave} disabled={isSaving}>
                  {isSaving ? 'Saving...' : (
                    <>
                      <Save size={18} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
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
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: white;
        }

        .settings-content {
          padding: 3rem;
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
        }

        .settings-container {
          display: flex;
          background: var(--admin-card-bg);
          border: 1px solid var(--admin-border);
          border-radius: 16px;
          overflow: hidden;
          min-height: 600px;
          transition: background 0.3s, border-color 0.3s;
        }

        .settings-sidebar {
          width: 250px;
          background: rgba(15, 23, 42, 0.02);
          border-right: 1px solid var(--admin-border);
          padding: 2rem 0;
        }

        .settings-nav {
          display: flex;
          flex-direction: column;
        }

        .tab-btn {
          display: flex;
          align-items: center;
          gap: 1rem;
          width: 100%;
          padding: 1.2rem 2rem;
          background: transparent;
          border: none;
          color: var(--admin-text-sub);
          font-size: 0.95rem;
          font-family: inherit;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
          border-left: 3px solid transparent;
        }

        .tab-btn:hover {
          color: var(--admin-text-main);
          background: rgba(59, 130, 246, 0.05);
        }

        .tab-btn.active {
          color: var(--admin-accent);
          background: rgba(59, 130, 246, 0.1);
          border-left: 3px solid var(--admin-accent);
        }

        .settings-forms {
          flex-grow: 1;
          padding: 3rem;
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .settings-pane {
          animation: fadeIn 0.4s ease-out;
          flex-grow: 1;
        }

        .settings-pane h2 {
          margin: 0 0 0.5rem 0;
          font-size: 1.5rem;
        }

        .subtitle {
          color: var(--admin-text-sub);
          margin-bottom: 2.5rem;
          font-size: 0.95rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
          max-width: 500px;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.6rem;
          color: var(--admin-text-main);
          font-weight: 500;
          font-size: 0.95rem;
        }

        .form-group input {
          width: 100%;
          background: var(--admin-bg);
          border: 1px solid var(--admin-border);
          border-radius: 10px;
          padding: 0.9rem 1.2rem;
          color: var(--admin-text-main);
          font-size: 1rem;
          font-family: inherit;
          transition: all 0.3s;
        }

        .form-group input:focus {
          outline: none;
          border-color: var(--admin-accent);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
        }

        .theme-toggle-group {
          display: flex;
          background: var(--admin-bg);
          border: 1px solid var(--admin-border);
          border-radius: 10px;
          overflow: hidden;
          width: 100%;
        }

        .theme-btn {
          flex: 1;
          padding: 0.9rem 1.2rem;
          background: transparent;
          border: none;
          color: var(--admin-text-sub);
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .theme-btn:not(:last-child) {
          border-right: 1px solid var(--admin-border);
        }

        .theme-btn:hover {
          background: rgba(59, 130, 246, 0.05);
          color: var(--admin-text-main);
        }

        .theme-btn.active {
          background: var(--admin-accent);
          color: white;
        }

        .disabled-input {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .placeholder-pane {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: #94a3b8;
          height: 100%;
        }

        .empty-state-icon {
          background: rgba(59, 130, 246, 0.1);
          color: #3b82f6;
          padding: 1.5rem;
          border-radius: 50%;
          margin-bottom: 1.5rem;
        }

        .settings-actions {
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid #334155;
          display: flex;
          justify-content: flex-end;
        }

        .save-btn {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: #3b82f6;
          color: white;
          border: none;
          padding: 0.8rem 2rem;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 4px 14px rgba(59, 130, 246, 0.4);
        }

        .save-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          filter: brightness(1.1);
        }

        .save-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

// Extracted internal icon
const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>;

export default AdminSettings;
