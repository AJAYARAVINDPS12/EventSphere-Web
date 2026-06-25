import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ArrowLeft, Shield, UserCheck, AlertCircle, Clock, Trash2 } from 'lucide-react';
import AdminNavbar from './admin-navbar';
import { getAdminNotifications, clearAllAdminNotifications, markAdminNotificationAsRead } from '../../services/registrationService';

const AdminNotification = () => {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchAdminNotifications();
    }, []);

    const fetchAdminNotifications = async () => {
        const email = localStorage.getItem('adminEmail');
        if (!email) {
            navigate('/admin-login');
            return;
        }

        try {
            const res = await getAdminNotifications(email);
            setNotifications(res.data || []);
        } catch (err) {
            console.error("Failed to fetch admin notifications:", err);
        } finally {
            setIsLoading(false);
        }
    };

    const markAsRead = async (id) => {
        try {
            await markAdminNotificationAsRead(id);
            setNotifications(notifications.map(n => 
                n.id === id ? { ...n, unread: false } : n
            ));
        } catch (err) {
            console.error("Failed to mark as read:", err);
        }
    };

    const handleClearAll = async () => {
        const email = localStorage.getItem('adminEmail');
        if (!email) return;

        if (window.confirm("Are you sure you want to clear all notification logs?")) {
            try {
                await clearAllAdminNotifications(email);
                setNotifications([]);
            } catch (err) {
                console.error("Failed to clear notifications:", err);
            }
        }
    };

    const getIcon = (type) => {
        switch(type) {
            case 'security': return <Shield size={18} />;
            case 'user': return <UserCheck size={18} />;
            case 'alert': return <AlertCircle size={18} />;
            case 'event': return <Bell size={18} />;
            case 'success': return <UserCheck size={18} />;
            default: return <Bell size={18} />;
        }
    };

    return (
        <div className="admin-layout">
            <AdminNavbar />
            
            <main className="admin-main">
                <header className="admin-header">
                    <div className="header-nav">
                        <button className="nav-back" onClick={() => navigate('/admin-dashboard')}>
                            <ArrowLeft size={20} />
                        </button>
                        <h1 className="header-title">System Alerts</h1>
                    </div>
                </header>

                <section className="notifications-body">
                    <div className="alerts-card">
                        <div className="alerts-head">
                            <h3>Administrative Notifications</h3>
                            <button className="clear-all" onClick={handleClearAll}>
                                <Trash2 size={14} />
                                Clear Logs
                            </button>
                        </div>

                        <div className="alerts-list">
                            {isLoading ? (
                                <div className="no-alerts">
                                    <div className="loading-pulse"></div>
                                    <p>Retrieving system logs...</p>
                                </div>
                            ) : notifications.length > 0 ? (
                                notifications.map((notification) => (
                                    <div 
                                        key={notification.id} 
                                        className={`alert-entry ${notification.unread ? 'new-alert' : ''}`}
                                        onClick={() => markAsRead(notification.id)}
                                    >
                                        <div className={`alert-symbol ${notification.type}`}>
                                            {getIcon(notification.type)}
                                        </div>
                                        <div className="alert-info">
                                            <div className="alert-text">
                                                <h4>{notification.title}</h4>
                                                <p>{notification.message}</p>
                                            </div>
                                            <div className="alert-time-meta">
                                                <Clock size={12} />
                                                <span>{notification.time}</span>
                                            </div>
                                        </div>
                                        {notification.unread && <div className="status-indicator"></div>}
                                    </div>
                                ))
                            ) : (
                                <div className="no-alerts">
                                    <div className="hush-icon">
                                        <Bell size={48} />
                                    </div>
                                    <h4>No active alerts</h4>
                                    <p>System is running smoothly. All logs are cleared.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </main>

            <style>{`
                .admin-layout { background: var(--admin-bg); min-height: 100vh; display: flex; color: var(--admin-text-main); }
                .admin-main { flex: 1; display: flex; flex-direction: column; }
                
                .admin-header {
                    background: var(--admin-card-bg);
                    border-bottom: 1px solid var(--admin-border);
                    padding: 1.5rem 3rem;
                }

                .header-nav { display: flex; align-items: center; gap: 1.5rem; }
                
                .nav-back {
                    background: none;
                    border: 1px solid var(--admin-border);
                    color: var(--admin-text-main);
                    cursor: pointer;
                    width: 40px;
                    height: 40px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s;
                }
                .nav-back:hover { border-color: var(--admin-accent); color: var(--admin-accent); transform: translateX(-3px); }

                .header-title { font-size: 1.6rem; font-weight: 700; margin: 0; }

                .notifications-body { padding: 3rem; max-width: 1000px; margin: 0 auto; width: 100%; }

                .alerts-card {
                    background: var(--admin-card-bg);
                    border: 1px solid var(--admin-border);
                    border-radius: 24px;
                    overflow: hidden;
                }

                .alerts-head {
                    padding: 1.5rem 2rem;
                    border-bottom: 1px solid var(--admin-border);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .alerts-head h3 { margin: 0; font-size: 1.1rem; color: var(--admin-text-main); }

                .clear-all {
                    background: rgba(239, 68, 68, 0.1);
                    border: 1px solid rgba(239, 68, 68, 0.2);
                    color: #ef4444;
                    padding: 0.5rem 1rem;
                    border-radius: 10px;
                    font-size: 0.85rem;
                    font-weight: 600;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: all 0.3s;
                }
                .clear-all:hover { background: #ef4444; color: white; }

                .alerts-list { display: flex; flex-direction: column; }

                .alert-entry {
                    padding: 1.5rem 2rem;
                    display: flex;
                    gap: 1.5rem;
                    border-bottom: 1px solid var(--admin-border);
                    cursor: pointer;
                    transition: all 0.3s;
                    position: relative;
                }
                .alert-entry:last-child { border-bottom: none; }
                .alert-entry:hover { background: rgba(59, 130, 246, 0.05); }
                .alert-entry.new-alert { background: rgba(59, 130, 246, 0.08); }

                .alert-symbol {
                    width: 48px;
                    height: 48px;
                    border-radius: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    border: 1px solid var(--admin-border);
                }

                .alert-symbol.security { background: rgba(99, 102, 241, 0.1); color: #6366f1; border-color: rgba(99, 102, 241, 0.2); }
                .alert-symbol.user { background: rgba(16, 185, 129, 0.1); color: #10b981; border-color: rgba(16, 185, 129, 0.2); }
                .alert-symbol.system { background: rgba(245, 158, 11, 0.1); color: #f59e0b; border-color: rgba(245, 158, 11, 0.2); }

                .alert-info { flex: 1; display: flex; flex-direction: column; gap: 0.8rem; }
                
                .alert-text h4 { margin: 0 0 0.4rem 0; font-size: 1.05rem; color: var(--admin-text-main); }
                .alert-text p { margin: 0; font-size: 0.9rem; color: var(--admin-text-sub); line-height: 1.6; }

                .alert-time-meta {
                    display: flex;
                    align-items: center;
                    gap: 0.4rem;
                    font-size: 0.75rem;
                    color: var(--admin-text-sub);
                    opacity: 0.8;
                }

                .status-indicator {
                    width: 10px;
                    height: 10px;
                    background: var(--admin-accent);
                    border-radius: 50%;
                    position: absolute;
                    right: 2rem;
                    top: 2rem;
                    box-shadow: 0 0 10px var(--admin-accent);
                }

                .no-alerts {
                    padding: 6rem 2rem;
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 1.2rem;
                }
                .hush-icon {
                    width: 100px;
                    height: 100px;
                    background: var(--admin-bg);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--admin-text-sub);
                    opacity: 0.5;
                }
                .loading-pulse {
                    width: 60px;
                    height: 60px;
                    background: var(--admin-accent);
                    border-radius: 50%;
                    animation: pulse 1.5s ease-in-out infinite;
                    margin-bottom: 1.5rem;
                    opacity: 0.2;
                }
                @keyframes pulse {
                    0% { transform: scale(0.8); opacity: 0.2; }
                    50% { transform: scale(1.1); opacity: 0.5; }
                    100% { transform: scale(0.8); opacity: 0.2; }
                }
                .no-alerts h4 { margin: 0; font-size: 1.3rem; }
                .no-alerts p { margin: 0; color: var(--admin-text-sub); font-size: 0.95rem; }
            `}</style>
        </div>
    );
};

export default AdminNotification;
