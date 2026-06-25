import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, User, Bell, Globe, ChevronRight, Moon, Sun, Monitor, Palette, Shield } from 'lucide-react';
import UserNavbar from './user-navbar';
import { getUserProfile, updateUserStatus } from '../../services/authService';

const UserSettings = () => {
    const navigate = useNavigate();
    const [themeMode, setThemeMode] = useState(localStorage.getItem('appTheme') || 'light'); 
    const [isActive, setIsActive] = useState(true);
    const [userName, setUserName] = useState('User Account');

    useEffect(() => {
        // Apply initial theme
        const savedTheme = localStorage.getItem('appTheme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        const fetchSettings = async () => {
            const savedEmail = localStorage.getItem('userEmail');
            if (savedEmail) {
                try {
                    const res = await getUserProfile(savedEmail);
                    if (res.data) {
                        setUserName(res.data.name);
                        setIsActive(res.data.active);
                    }
                } catch (err) {
                    console.error("Failed to load user settings:", err);
                }
            }
        };
        fetchSettings();
    }, []);

    const handleThemeChange = (newTheme) => {
        setThemeMode(newTheme);
        localStorage.setItem('appTheme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    const handleStatusToggle = async () => {
        const email = localStorage.getItem('userEmail');
        if (!email) return;

        const newStatus = !isActive;
        setIsActive(newStatus);
        
        try {
            await updateUserStatus(email, newStatus);
        } catch (err) {
            console.error("Failed to update status:", err);
            setIsActive(!newStatus);
        }
    };

    const settingGroups = [
        {
            title: 'Account Settings',
            items: [
                { 
                    icon: <User size={20} />, 
                    label: 'Profile Information', 
                    desc: 'Name, email, and personal details',
                    action: () => navigate('/user-profile')
                },
                { 
                    icon: <Bell size={20} />, 
                    label: 'Notifications', 
                    desc: 'Manage event alerts and reminders',
                    action: () => navigate('/user-notification')
                }
            ]
        },
        {
            title: 'Preferences',
            items: [
                { icon: <Globe size={20} />, label: 'Language', desc: 'English (US)' }
            ]
        }
    ];

    return (
        <div className="dashboard-layout">
            <UserNavbar />

            <main className="main-content">
                <header className="top-header">
                    <h1 className="header-title">Settings</h1>
                    <div className="user-profile">
                        <div className="avatar">{userName.charAt(0).toUpperCase()}</div>
                        <span>{userName}</span>
                    </div>
                </header>

                <section className="settings-container">
                    <div className="settings-grid">
                        <div className="settings-panel">
                            {settingGroups.map((group, idx) => (
                                <div key={idx} className="setting-group">
                                    <h3 className="group-title">{group.title}</h3>
                                    <div className="setting-list">
                                        {group.items.map((item, iIdx) => (
                                            <div key={iIdx} className="setting-card" onClick={item.action}>
                                                <div className="setting-lead">
                                                    <div className="setting-icon">{item.icon}</div>
                                                    <div className="setting-text">
                                                        <h4>{item.label}</h4>
                                                        <p>{item.desc}</p>
                                                    </div>
                                                </div>
                                                <ChevronRight size={18} className="chevron" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="quick-settings">
                            <div className="status-card">
                                <h3>Active Status</h3>
                                <div className="status-toggle">
                                    <span>Online Status</span>
                                    <div className={`toggle ${isActive ? 'active' : ''}`} onClick={handleStatusToggle}></div>
                                </div>
                                <p className="status-desc">Allow others to see when you are active in the system.</p>
                            </div>

                            <div className="theme-card shadow-card">
                                <h3>Appearance</h3>
                                <div className="theme-options">
                                    <div className={`theme-thumb dark ${themeMode === 'dark' ? 'active' : ''}`} onClick={() => handleThemeChange('dark')}>
                                        <Moon size={20} />
                                        <span>Black</span>
                                    </div>
                                    <div className={`theme-thumb light ${themeMode === 'light' ? 'active' : ''}`} onClick={() => handleThemeChange('light')}>
                                        <Sun size={20} />
                                        <span>Light</span>
                                    </div>
                                    <div className={`theme-thumb system ${themeMode === 'default' ? 'active' : ''}`} onClick={() => handleThemeChange('default')}>
                                        <Monitor size={20} />
                                        <span>Default</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <style>{`
                .dashboard-layout {
                    background: var(--app-bg);
                    color: var(--app-text-main);
                    transition: all 0.3s ease;
                }
                .main-content {
                    background: var(--app-bg);
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                }
                .top-header {
                    background: var(--app-card-bg);
                    border-bottom: 1px solid var(--app-border);
                    padding: 1.5rem 3rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .header-title { font-size: 1.8rem; font-weight: 700; margin: 0; color: var(--app-text-main); }
                
                .user-profile {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    color: var(--app-text-main);
                }
                
                .avatar {
                    width: 35px;
                    height: 35px;
                    background: var(--app-accent);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    color: white;
                }

                .settings-container { padding: 3rem; max-width: 1300px; margin: 0 auto; width: 100%; }

                .settings-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 3rem; }

                .group-title { 
                    font-size: 0.9rem; 
                    text-transform: uppercase; 
                    letter-spacing: 1.5px; 
                    color: var(--app-text-sub); 
                    margin-bottom: 1.5rem;
                    padding-left: 0.5rem;
                }

                .setting-group { margin-bottom: 3.5rem; }
                .setting-list { display: flex; flex-direction: column; gap: 1rem; }

                .setting-card {
                    background: var(--app-card-bg);
                    border: 1px solid var(--app-border);
                    padding: 1.5rem;
                    border-radius: 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    cursor: pointer;
                    transition: all 0.3s;
                    color: var(--app-text-main);
                }
                .setting-card:hover { background: rgba(59, 130, 246, 0.05); transform: translateX(5px); border-color: var(--app-accent); }
                .setting-card:hover .chevron { color: var(--app-accent); }

                .setting-lead { display: flex; gap: 1.5rem; align-items: center; }
                .setting-icon { 
                    width: 45px; 
                    height: 45px; 
                    border-radius: 12px; 
                    background: var(--app-bg); 
                    display: flex; 
                    align-items: center; 
                    justify-content: center;
                    color: var(--app-accent);
                    border: 1px solid var(--app-border);
                }

                .setting-text h4 { margin: 0; font-size: 1.1rem; color: var(--app-text-main); }
                .setting-text p { margin: 0.2rem 0 0 0; color: var(--app-text-sub); font-size: 0.85rem; }
                .chevron { color: var(--app-text-sub); transition: color 0.3s; }

                .status-card, .theme-card {
                    background: var(--app-card-bg);
                    border: 1px solid var(--app-border);
                    padding: 2rem;
                    border-radius: 24px;
                    margin-bottom: 2rem;
                    color: var(--app-text-main);
                }

                .status-toggle {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin: 1.5rem 0 1rem 0;
                    padding: 1rem;
                    background: var(--app-bg);
                    border-radius: 12px;
                    border: 1px solid var(--app-border);
                }

                .toggle { width: 44px; height: 24px; background: var(--app-border); border-radius: 20px; position: relative; cursor: pointer; }
                .toggle.active { background: var(--app-accent); }
                .toggle::after { content: ''; position: absolute; top: 4px; left: 4px; width: 16px; height: 16px; background: white; border-radius: 50%; transition: left 0.3s; }
                .toggle.active::after { left: 24px; }

                .status-desc { font-size: 0.8rem; color: var(--app-text-sub); line-height: 1.5; }

                .theme-options { display: flex; gap: 1rem; margin-top: 1.5rem; }
                .theme-thumb {
                    flex: 1;
                    padding: 1.5rem;
                    border-radius: 15px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.8rem;
                    cursor: pointer;
                    border: 1px solid var(--app-border);
                    transition: all 0.3s;
                    background: var(--app-bg);
                }

                .theme-thumb.dark { background: #000000; color: white; border-color: #333; }
                .theme-thumb.light { background: #ffffff; color: #1e293b; border-color: #e2e8f0; }
                .theme-thumb.active { border-color: var(--app-accent); background: rgba(16, 185, 129, 0.05); }

                .theme-thumb span { font-size: 0.75rem; font-weight: 600; }
            `}</style>
        </div>
    );
};

export default UserSettings;
