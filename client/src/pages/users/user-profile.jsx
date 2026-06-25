import React, { useState, useEffect } from 'react';
import { User, Mail, Shield, BookOpen, Settings, Camera, Edit3, Key, LogOut, ChevronRight } from 'lucide-react';
import UserNavbar from './user-navbar';
import { useNavigate } from 'react-router-dom';
import { getUserProfile } from '../../services/authService';
import { getUserRegistrations, getUserPaidRegistrations } from '../../services/registrationService';

const UserProfile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState({
        name: 'Loading...',
        email: 'Loading...',
        role: 'USER',
        memberSince: 'March 2026',
        enrolledCount: 0
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const loggedInEmail = localStorage.getItem('userEmail');
                if (!loggedInEmail) {
                    navigate('/user-login');
                    return;
                }

                // Fetch full user profile
                const profileRes = await getUserProfile(loggedInEmail);
                if (profileRes.data) {
                    setUser(prev => ({
                        ...prev,
                        name: profileRes.data.name,
                        email: profileRes.data.email,
                        role: profileRes.data.role || 'USER'
                    }));
                }

                // Fetch enrollment counts (Free + Paid)
                const [freeRes, paidRes] = await Promise.all([
                    getUserRegistrations(loggedInEmail),
                    getUserPaidRegistrations(loggedInEmail)
                ]);
                
                const totalEnrollments = (freeRes.data?.length || 0) + (paidRes.data?.length || 0);

                setUser(prev => ({
                    ...prev,
                    enrolledCount: totalEnrollments
                }));
            } catch (err) {
                console.error("Failed to load user profile:", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchUserData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('userRole');
        localStorage.removeItem('userEmail');
        navigate('/user-login');
    };

    return (
        <div className="dashboard-layout">
            <UserNavbar />
            
            <main className="main-content">
                <header className="top-header">
                    <div className="header-brand">
                        <span>Account Profile</span>
                    </div>
                </header>

                <section className="profile-container">
                    <div className="profile-hero">
                        <div className="profile-info-card">
                            <div className="avatar-wrapper">
                                <div className="large-avatar">{user.name.charAt(0)}</div>
                                <button className="edit-avatar-btn"><Camera size={18} /></button>
                            </div>
                            <div className="user-meta">
                                <h1>{user.name}</h1>
                                <p className="email-meta"><Mail size={16} /> {user.email}</p>
                                <div className="badge-group">
                                    <span className="role-badge"><Shield size={14} /> {user.role}</span>
                                    <span className="member-badge">Member since {user.memberSince}</span>
                                </div>
                            </div>
                            <div className="profile-actions">
                                <button className="edit-profile-btn" onClick={() => navigate('/user-edit-profile')}>
                                    <Edit3 size={18} /> Edit Profile
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="profile-grid">
                        <div className="profile-stats-card">
                            <h3>Activity Snapshot</h3>
                            <div className="mini-stats">
                                <div className="mini-stat">
                                    <span className="stat-label">Events Enrolled</span>
                                    <span className="stat-value">{user.enrolledCount}</span>
                                </div>
                            </div>
                        </div>

                        <div className="settings-quick-access">
                            <h3>Account Security</h3>
                            <div className="settings-list">
                                <div className="setting-item" onClick={() => navigate('/user-change-password')}>
                                    <div className="setting-info">
                                        <Key size={20} />
                                        <div>
                                            <h4>Change Password</h4>
                                            <p>Update your security credentials</p>
                                        </div>
                                    </div>
                                    <ChevronRight size={20} />
                                </div>
                                <button className="danger-logout" onClick={handleLogout}>
                                    <LogOut size={20} />
                                    <span>Sign Out of Account</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>


            <style>{`
                .top-header {
                    display: flex;
                    align-items: center;
                    padding: 1.5rem 3rem;
                    border-bottom: 1px solid var(--app-border);
                    background: var(--app-card-bg);
                    position: sticky;
                    top: 0;
                    z-index: 10;
                    transition: all 0.3s;
                }

                .header-brand { font-size: 1.1rem; font-weight: 600; color: var(--app-text-sub); }

                .profile-container { padding: 3rem; max-width: 1200px; margin: 0 auto; width: 100%; }

                .profile-hero { margin-bottom: 3rem; position: relative; }

                .profile-info-card {
                    background: var(--app-card-bg);
                    border: 1px solid var(--app-border);
                    border-radius: 30px;
                    padding: 2.5rem;
                    display: flex;
                    align-items: center;
                    gap: 3rem;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.05);
                    transition: all 0.3s;
                }

                .avatar-wrapper { position: relative; }
                .large-avatar {
                    width: 1200px;
                    max-width: 120px;
                    height: 120px;
                    background: var(--app-accent);
                    border-radius: 35px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 3rem;
                    font-weight: 800;
                    color: white;
                    border: 5px solid var(--app-bg);
                }

                .edit-avatar-btn {
                    position: absolute;
                    bottom: -5px;
                    right: -5px;
                    background: var(--app-accent);
                    color: white;
                    border: none;
                    width: 35px;
                    height: 35px;
                    border-radius: 12px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
                }

                .user-meta h1 { font-size: 2.5rem; margin: 0 0 0.5rem 0; color: var(--app-text-main); }
                .email-meta { display: flex; align-items: center; gap: 0.5rem; color: var(--app-text-sub); font-size: 1.1rem; }

                .badge-group { display: flex; gap: 1rem; margin-top: 1.2rem; }
                .role-badge, .member-badge {
                    padding: 0.4rem 1rem;
                    border-radius: 10px;
                    font-size: 0.85rem;
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                .role-badge { background: rgba(16, 185, 129, 0.1); color: var(--app-accent); }
                .member-badge { background: var(--app-bg); color: var(--app-text-sub); border: 1px solid var(--app-border); }

                .profile-actions { margin-left: auto; }
                .edit-profile-btn {
                    padding: 0.8rem 1.8rem;
                    background: var(--app-accent);
                    color: white;
                    border: none;
                    border-radius: 12px;
                    font-weight: 700;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 0.8rem;
                    transition: all 0.3s;
                }
                .edit-profile-btn:hover { filter: brightness(1.1); transform: translateY(-2px); }

                .profile-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; margin-top: 3rem; }
                .profile-stats-card, .settings-quick-access {
                    background: var(--app-card-bg);
                    border: 1px solid var(--app-border);
                    border-radius: 24px;
                    padding: 2.5rem;
                    transition: all 0.3s;
                }

                .mini-stats { display: flex; flex-direction: column; gap: 1.5rem; margin-top: 2rem; }
                .mini-stat { display: flex; flex-direction: column; gap: 0.5rem; }
                .stat-label { color: var(--app-text-sub); font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; }
                .stat-value { font-size: 1.8rem; font-weight: 700; color: var(--app-text-main); }

                .settings-list { display: flex; flex-direction: column; gap: 1.5rem; margin-top: 2rem; }
                .setting-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1.2rem;
                    background: var(--app-bg);
                    border-radius: 18px;
                    cursor: pointer;
                    transition: all 0.3s;
                    border: 1px solid var(--app-border);
                    color: var(--app-text-main);
                }
                .setting-item:hover { border-color: var(--app-accent); background: rgba(16, 185, 129, 0.05); }

                .setting-info { display: flex; gap: 1.2rem; align-items: center; }
                .setting-info h4 { margin: 0; font-size: 1.1rem; color: var(--app-text-main); }
                .setting-info p { margin: 0; color: var(--app-text-sub); font-size: 0.85rem; }

                .danger-logout {
                    margin-top: 1rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 1rem;
                    width: 100%;
                    padding: 1.2rem;
                    background: rgba(239, 68, 68, 0.1);
                    color: #ef4444;
                    border: 1px solid rgba(239, 68, 68, 0.2);
                    border-radius: 18px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: all 0.3s;
                }
                .danger-logout:hover { background: #ef4444; color: white; }
            `}</style>
        </div>
    );
};

export default UserProfile;
