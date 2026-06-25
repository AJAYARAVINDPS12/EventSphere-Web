import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Search, CalendarDays, Filter, ChevronRight, XCircle } from 'lucide-react';
import UserNavbar from './user-navbar';
import { useNavigate } from 'react-router-dom';
import { getUserRegistrations, getUserPaidRegistrations } from '../../services/registrationService';
import { getUserProfile } from '../../services/authService';

const UserEnrolledEvents = () => {
    const navigate = useNavigate();
    const [enrolledEvents, setEnrolledEvents] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [userName, setUserName] = useState('User');

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const userEmail = localStorage.getItem('userEmail');
            if (userEmail) {
                const profileRes = await getUserProfile(userEmail);
                if (profileRes.data) {
                    setUserName(profileRes.data.name);
                }
            }
            
            const [freeRes, paidRes] = await Promise.all([
                getUserRegistrations(userEmail || 'user@example.com'),
                getUserPaidRegistrations(userEmail || 'user@example.com')
            ]);

            const merged = [
                ...(freeRes.data || []).map(r => ({ ...r, type: 'Free' })),
                ...(paidRes.data || []).map(r => ({ ...r, type: 'Paid' }))
            ].sort((a,b) => new Date(b.registrationDate) - new Date(a.registrationDate));

            setEnrolledEvents(merged);
        } catch (err) {
            console.error("Failed to fetch enrollments:", err);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredEvents = enrolledEvents.filter(event => 
        event.eventTitle.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="dashboard-layout">
            <UserNavbar />
            
            <main className="main-content">
                <header className="top-header">
                    <div className="header-brand">
                        <span>User Dashboard</span>
                    </div>
                    <div className="user-profile" onClick={() => navigate('/user-profile')} style={{ cursor: 'pointer' }}>
                        <div className="avatar">{userName.charAt(0).toUpperCase()}</div>
                        <span>{userName}</span>
                    </div>
                </header>

                <section className="enrolled-section">
                    <div className="section-header">
                        <div>
                            <h1>Enrolled Events</h1>
                            <p className="subtitle">Track and manage your registered attendance.</p>
                        </div>
                        <div className="header-actions">
                            <button className="discovery-btn" onClick={() => navigate('/user-event-details')}>
                                Find More Events
                            </button>
                        </div>
                    </div>

                    <div className="enrollment-search">
                        <Search size={20} className="search-icon" />
                        <input 
                            type="text" 
                            placeholder="Search your enrollments by title..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {isLoading ? (
                        <div className="loading-grid">
                            {[1, 2, 3].map(i => <div key={i} className="skeleton-card"></div>)}
                        </div>
                    ) : filteredEvents.length > 0 ? (
                        <div className="enrollment-list">
                            {filteredEvents.map((reg) => (
                                <div key={reg.id || reg._id} className="enrollment-card">
                                    <div className={`status-indicator ${reg.type === 'Paid' ? 'paid' : 'active'}`}>
                                        {reg.type === 'Paid' ? 'PAID' : 'Confirmed'}
                                    </div>
                                    <div className="card-info">
                                        <h3>{reg.eventTitle}</h3>
                                        <div className="info-row">
                                            <div className="info-tag"><Calendar size={14} /> {reg.eventDate}</div>
                                            <div className="info-tag"><MapPin size={14} /> {reg.eventLocation}</div>
                                        </div>
                                    </div>
                                    <div className="card-actions">
                                        <button className="view-details" onClick={() => navigate(`/user/event-view/${reg.eventId}`)}>
                                            View Details <ChevronRight size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-enrollment">
                            <div className="empty-icon-shell">
                                <CalendarDays size={50} />
                            </div>
                            <h2>No Active Enrollments</h2>
                            <p>You haven't registered for any events yet. Explore available events to get started!</p>
                            <button className="main-cta" onClick={() => navigate('/user-event-details')}>
                                Explore Events
                            </button>
                        </div>
                    )}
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
                    transition: all 0.3s ease;
                }

                .header-brand { font-size: 1.1rem; font-weight: 600; color: var(--app-text-sub); }

                .enrollment-search {
                    position: relative;
                    margin-bottom: 3rem;
                    background: var(--app-card-bg);
                    border: 1px solid var(--app-border);
                    border-radius: 15px;
                    padding: 0.8rem 1.5rem;
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    transition: all 0.3s;
                }

                .enrollment-search:focus-within {
                    border-color: var(--app-accent);
                    background: var(--app-bg);
                    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
                }

                .enrollment-search .search-icon { color: var(--app-text-sub); }

                .enrollment-search input {
                    background: transparent;
                    border: none;
                    color: var(--app-text-main);
                    outline: none;
                    width: 100%;
                    font-size: 1rem;
                }

                .enrolled-section {
                    padding: 3rem;
                    max-width: 1200px;
                    width: 100%;
                    margin: 0 auto;
                }

                .section-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 4rem;
                    color: var(--app-text-main);
                }

                .section-header h1 { font-size: 2.5rem; margin-bottom: 0.5rem; }
                .subtitle { color: var(--app-text-sub); font-size: 1.1rem; }

                .discovery-btn {
                    padding: 0.8rem 1.5rem;
                    background: rgba(16, 185, 129, 0.1);
                    color: var(--app-accent);
                    border: 1px solid var(--app-accent);
                    border-radius: 12px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.3s;
                }

                .discovery-btn:hover { background: var(--app-accent); color: white; }

                .enrollment-list { display: flex; flex-direction: column; gap: 1.5rem; }
                .enrollment-card {
                    background: var(--app-card-bg);
                    border: 1px solid var(--app-border);
                    border-radius: 20px;
                    padding: 1.5rem 2rem;
                    display: flex;
                    align-items: center;
                    gap: 2rem;
                    transition: all 0.3s;
                    color: var(--app-text-main);
                }
                .enrollment-card:hover { background: rgba(16, 185, 129, 0.05); border-color: var(--app-accent); }

                .status-indicator {
                    padding: 0.4rem 1rem;
                    border-radius: 10px;
                    font-size: 0.8rem;
                    font-weight: 700;
                    text-transform: uppercase;
                }

                .status-indicator.active {
                    background: rgba(16, 185, 129, 0.1);
                    color: var(--app-accent);
                    border: 1px solid rgba(16, 185, 129, 0.2);
                }

                .status-indicator.paid {
                    background: rgba(59, 130, 246, 0.1);
                    color: #3b82f6;
                    border: 1px solid rgba(59, 130, 246, 0.2);
                }

                .card-info { flex-grow: 1; }
                .card-info h3 { font-size: 1.3rem; margin: 0 0 0.5rem 0; color: var(--app-text-main); }
                .info-row { display: flex; gap: 2rem; }
                .info-tag { display: flex; align-items: center; gap: 0.6rem; color: var(--app-text-sub); font-size: 0.9rem; }

                .view-details {
                    background: var(--app-bg);
                    border: 1px solid var(--app-border);
                    color: var(--app-text-main);
                    padding: 0.6rem 1.2rem;
                    border-radius: 10px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: all 0.3s;
                }
                .view-details:hover { background: var(--app-accent); color: white; border-color: var(--app-accent); }

                .empty-enrollment {
                    text-align: center;
                    padding: 6rem 0;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }

                .empty-icon-shell {
                    width: 120px;
                    height: 120px;
                    background: var(--app-card-bg);
                    border-radius: 40px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 2rem;
                    color: var(--app-text-sub);
                    border: 1px solid var(--app-border);
                }

                .empty-enrollment h2 { font-size: 2rem; margin-bottom: 1rem; color: var(--app-text-main); }
                .empty-enrollment p { color: var(--app-text-sub); max-width: 400px; margin-bottom: 2.5rem; line-height: 1.6; }

                .main-cta {
                    padding: 1.2rem 3rem;
                    background: var(--app-accent);
                    color: white;
                    border: none;
                    border-radius: 15px;
                    font-weight: 700;
                    font-size: 1.1rem;
                    cursor: pointer;
                    box-shadow: 0 10px 20px rgba(16, 185, 129, 0.2);
                    transition: transform 0.3s;
                }

                .main-cta:hover { transform: translateY(-3px); filter: brightness(1.1); }

                .skeleton-card {
                    height: 150px;
                    background: var(--app-card-bg);
                    border: 1px solid var(--app-border);
                    border-radius: 20px;
                    margin-bottom: 1.5rem;
                    animation: pulse 1.5s infinite;
                }

                @keyframes pulse { 0% { opacity: 0.5; } 50% { opacity: 0.8; } 100% { opacity: 0.5; } }
            `}</style>
        </div>
    );
};

export default UserEnrolledEvents;
