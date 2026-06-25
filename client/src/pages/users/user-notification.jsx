import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ArrowLeft, Calendar, Info, CheckCircle, Clock } from 'lucide-react';
import UserNavbar from './user-navbar';
import { getNotifications, clearAllNotifications, markNotificationAsRead } from '../../services/registrationService';

const UserNotification = () => {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchUserNotifications();
    }, []);

    const fetchUserNotifications = async () => {
        const email = localStorage.getItem('userEmail');
        if (!email) {
            navigate('/user-login');
            return;
        }

        try {
            const res = await getNotifications(email);
            setNotifications(res.data || []);
        } catch (err) {
            console.error("Failed to fetch notifications:", err);
        } finally {
            setIsLoading(false);
        }
    };

    const markAsRead = async (id) => {
        try {
            await markNotificationAsRead(id);
            setNotifications(notifications.map(n => 
                n.id === id ? { ...n, unread: false } : n
            ));
        } catch (err) {
            console.error("Failed to mark as read:", err);
        }
    };

    const handleClearAll = async () => {
        const email = localStorage.getItem('userEmail');
        if (!email) return;

        try {
            await clearAllNotifications(email);
            setNotifications([]);
        } catch (err) {
            console.error("Failed to clear notifications:", err);
        }
    };

    const getIcon = (type) => {
        switch(type) {
            case 'event': return <Calendar size={18} />;
            case 'info': return <Info size={18} />;
            case 'success': return <CheckCircle size={18} />;
            default: return <Bell size={18} />;
        }
    };

    return (
        <div className="dashboard-layout">
            <UserNavbar />
            
            <main className="main-content">
                <header className="top-header">
                    <div className="header-left">
                        <button className="back-btn" onClick={() => navigate('/user-settings')}>
                            <ArrowLeft size={20} />
                        </button>
                        <h1 className="header-title">Notifications</h1>
                    </div>
                </header>

                <section className="notifications-container">
                    <div className="notifications-card">
                        <div className="notifications-header">
                            <h3>All Notifications</h3>
                            <button className="clear-btn" onClick={handleClearAll}>Clear All</button>
                        </div>

                        <div className="notifications-list">
                            {isLoading ? (
                                <div className="empty-state">
                                    <div className="loading-spinner"></div>
                                    <p>Loading notifications...</p>
                                </div>
                            ) : notifications.length > 0 ? (
                                notifications.map((notification) => (
                                    <div 
                                        key={notification.id} 
                                        className={`notification-item ${notification.unread ? 'unread' : ''}`}
                                        onClick={() => markAsRead(notification.id)}
                                    >
                                        <div className={`notification-icon ${notification.type}`}>
                                            {getIcon(notification.type)}
                                        </div>
                                        <div className="notification-content">
                                            <div className="notification-main">
                                                <h4>{notification.title}</h4>
                                                <p>{notification.message}</p>
                                            </div>
                                            <div className="notification-meta">
                                                <Clock size={12} />
                                                <span>{notification.time}</span>
                                            </div>
                                        </div>
                                        {notification.unread && <div className="unread-dot"></div>}
                                    </div>
                                ))
                            ) : (
                                <div className="empty-state">
                                    <div className="empty-icon">
                                        <Bell size={48} />
                                    </div>
                                    <h4>No notifications yet</h4>
                                    <p>When you have alerts or updates, they'll show up here.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </main>

            <style>{`
                .dashboard-layout { background: var(--app-bg); min-height: 100vh; color: var(--app-text-main); }
                .main-content { padding: 0; }
                
                .top-header {
                    background: var(--app-card-bg);
                    border-bottom: 1px solid var(--app-border);
                    padding: 1.5rem 3rem;
                    display: flex;
                    align-items: center;
                }

                .header-left { display: flex; align-items: center; gap: 1.5rem; }
                
                .back-btn {
                    background: none;
                    border: 1px solid var(--app-border);
                    color: var(--app-text-main);
                    cursor: pointer;
                    width: 40px;
                    height: 40px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s;
                }
                .back-btn:hover { background: var(--app-border); transform: translateX(-3px); }

                .header-title { font-size: 1.6rem; font-weight: 700; margin: 0; }

                .notifications-container { padding: 3rem; max-width: 900px; margin: 0 auto; width: 100%; }

                .notifications-card {
                    background: var(--app-card-bg);
                    border: 1px solid var(--app-border);
                    border-radius: 24px;
                    overflow: hidden;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.05);
                }

                .notifications-header {
                    padding: 1.5rem 2rem;
                    border-bottom: 1px solid var(--app-border);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .notifications-header h3 { margin: 0; font-size: 1.1rem; }

                .clear-btn {
                    background: none;
                    border: none;
                    color: #ef4444;
                    font-size: 0.85rem;
                    font-weight: 600;
                    cursor: pointer;
                    opacity: 0.8;
                    transition: opacity 0.3s;
                }
                .clear-btn:hover { opacity: 1; text-decoration: underline; }

                .notifications-list { display: flex; flex-direction: column; }

                .notification-item {
                    padding: 1.5rem 2rem;
                    display: flex;
                    gap: 1.5rem;
                    border-bottom: 1px solid var(--app-border);
                    cursor: pointer;
                    transition: all 0.3s;
                    position: relative;
                }
                .notification-item:last-child { border-bottom: none; }
                .notification-item:hover { background: rgba(59, 130, 246, 0.03); }
                .notification-item.unread { background: rgba(59, 130, 246, 0.05); }

                .notification-icon {
                    width: 45px;
                    height: 45px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }

                .notification-icon.info { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }
                .notification-icon.event { background: rgba(16, 185, 129, 0.1); color: #10b981; }
                .notification-icon.success { background: rgba(34, 197, 94, 0.1); color: #22c55e; }

                .notification-content { flex: 1; display: flex; flex-direction: column; gap: 0.8rem; }
                
                .notification-main h4 { margin: 0 0 0.4rem 0; font-size: 1rem; color: var(--app-text-main); }
                .notification-main p { margin: 0; font-size: 0.9rem; color: var(--app-text-sub); line-height: 1.5; }

                .notification-meta {
                    display: flex;
                    align-items: center;
                    gap: 0.4rem;
                    font-size: 0.75rem;
                    color: var(--app-text-sub);
                    opacity: 0.7;
                }

                .unread-dot {
                    width: 8px;
                    height: 8px;
                    background: #3b82f6;
                    border-radius: 50%;
                    position: absolute;
                    right: 2rem;
                    top: 2rem;
                }

                .empty-state {
                    padding: 5rem 2rem;
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 1rem;
                }
                .empty-icon {
                    width: 100px;
                    height: 100px;
                    background: var(--app-bg);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--app-text-sub);
                    margin-bottom: 0.5rem;
                    opacity: 0.5;
                }
                .loading-spinner {
                    width: 40px;
                    height: 40px;
                    border: 3px solid var(--app-border);
                    border-top: 3px solid var(--app-accent);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin-bottom: 1rem;
                }
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                .empty-state h4 { margin: 0; font-size: 1.2rem; }
                .empty-state p { margin: 0; color: var(--app-text-sub); font-size: 0.9rem; }
            `}</style>
        </div>
    );
};

export default UserNotification;
