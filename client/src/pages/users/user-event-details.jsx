import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, MapPin, Clock, Filter, ChevronRight } from 'lucide-react';
import UserNavbar from './user-navbar';
import { getAllEvents } from '../../services/eventService';
import { getUserProfile } from '../../services/authService';

const UserEventDetails = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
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
        }

        const eventsRes = await getAllEvents();
        if (eventsRes.data) {
          setEvents(eventsRes.data.filter(e => e.title));
        }
      } catch (err) {
        console.error("Failed to load dashboard data:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredEvents = events.filter(event => {
    const title = event.title || '';
    const location = event.location || '';
    const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'All' || event.eventType === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="dashboard-layout">
      <UserNavbar />
      
      <main className="main-content">
        <header className="top-header">
          <div className="header-brand">
            <span>Event Discovery</span>
          </div>
          <div className="user-profile" onClick={() => navigate('/user-profile')} style={{ cursor: 'pointer' }}>
            <div className="avatar">{userName.charAt(0).toUpperCase()}</div>
            <span>{userName}</span>
          </div>
        </header>

        <section className="discovery-section">
          <div className="discovery-header">
            <div>
              <h1>Available Events</h1>
              <p className="subtitle">Discover workshops, seminars, and summits happening in your college.</p>
            </div>
            <div className="filter-group">
              <button className={`filter-pill ${filterType === 'All' ? 'active' : ''}`} onClick={() => setFilterType('All')}>All</button>
              <button className={`filter-pill ${filterType === 'Free' ? 'active' : ''}`} onClick={() => setFilterType('Free')}>Free</button>
              <button className={`filter-pill ${filterType === 'Paid' ? 'active' : ''}`} onClick={() => setFilterType('Paid')}>Paid</button>
            </div>
          </div>

          <div className="discovery-search">
            <Search size={22} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search by title or location..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {isLoading ? (
            <div className="loading-grid">
               {[1,2,3,4].map(i => <div key={i} className="skeleton-card"></div>)}
            </div>
          ) : (
            <div className="events-gallery">
              {filteredEvents.length > 0 ? (
                filteredEvents.map(event => (
                  <div 
                    key={event.id || event._id} 
                    className="event-discovery-card"
                    onClick={() => navigate(`/user/event-view/${event.id || event._id}`)}
                  >
                    <div className="card-banner">
                      {event.banner ? <img src={event.banner} alt={event.title} /> : <div className="placeholder-banner"><Calendar size={40} /></div>}
                      <div className="type-badge" data-type={event.eventType}>
                        {event.eventType === 'Paid' ? `₹${event.price}` : 'FREE'}
                      </div>
                    </div>
                    <div className="card-body">
                      <h3 className="card-title">{event.title}</h3>
                      <div className="card-meta">
                        <div className="meta-item"><Calendar size={14} /><span>{event.date}</span></div>
                        <div className="meta-item"><MapPin size={14} /><span className="truncate">{event.location}</span></div>
                      </div>
                      <div className="card-footer">
                        <div className="attendee-count"><span className="count-dot"></span><span>{event.capacity} Capacity</span></div>
                        <button className="view-more">Details <ChevronRight size={16} /></button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                   <h3>No events found</h3>
                   <p>Try adjusted your search or check back later.</p>
                </div>
              )}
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
          transition: background 0.3s, border-color 0.3s;
        }

        .header-brand { font-size: 1.1rem; font-weight: 600; color: var(--app-text-sub); }

        .discovery-search {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          background: var(--app-card-bg);
          border: 1px solid var(--app-border);
          border-radius: 18px;
          padding: 0.8rem 1.5rem;
          width: 100%;
          max-width: 600px;
          margin-bottom: 3.5rem;
          transition: all 0.3s;
        }

        .discovery-search:focus-within {
          border-color: var(--app-accent);
          background: var(--app-bg);
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.1);
        }

        .discovery-search .search-icon { color: var(--app-text-sub); }

        .discovery-search input {
          background: transparent;
          border: none;
          color: var(--app-text-main);
          outline: none;
          width: 100%;
          font-size: 1.1rem;
        }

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

        .discovery-section { padding: 3rem; max-width: 1400px; margin: 0 auto; width: 100%; }
        .empty-state { grid-column: 1 / -1; text-align: center; padding: 10rem 0; color: var(--app-text-sub); }
        .empty-state h3 { font-size: 1.8rem; color: var(--app-text-main); margin-bottom: 1rem; }
        .discovery-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 3rem; color: var(--app-text-main); }
        .discovery-header h1 { font-size: 2.2rem; margin-bottom: 0.5rem; }
        .subtitle { color: var(--app-text-sub); font-size: 1.1rem; }
        .filter-group { display: flex; gap: 0.8rem; background: var(--app-card-bg); padding: 0.4rem; border-radius: 12px; border: 1px solid var(--app-border); }
        .filter-pill { background: transparent; border: none; color: var(--app-text-sub); padding: 0.6rem 1.5rem; border-radius: 10px; cursor: pointer; font-weight: 600; transition: all 0.3s; }
        .filter-pill.active { background: var(--app-accent); color: white; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2); }
        .events-gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 2.5rem; }
        .event-discovery-card { background: var(--app-card-bg); border: 1px solid var(--app-border); border-radius: 24px; overflow: hidden; transition: all 0.4s; cursor: pointer; }
        .event-discovery-card:hover { transform: translateY(-10px); background: rgba(16, 185, 129, 0.05); border-color: var(--app-accent); }
        .card-banner { height: 200px; position: relative; overflow: hidden; }
        .card-banner img { width: 100%; height: 100%; object-fit: cover; }
        .placeholder-banner { width: 100%; height: 100%; background: var(--app-bg); display: flex; align-items: center; justify-content: center; color: var(--app-text-sub); opacity: 0.2; }
        .type-badge { position: absolute; top: 1.2rem; right: 1.2rem; padding: 0.5rem 1rem; border-radius: 12px; font-size: 0.8rem; font-weight: 700; backdrop-filter: blur(8px); }
        .type-badge[data-type="Paid"] { background: rgba(16, 185, 129, 0.8); color: white; }
        .type-badge[data-type="Free"] { background: rgba(0, 0, 0, 0.5); color: white; border: 1px solid rgba(255, 255, 255, 0.2); }
        .card-body { padding: 1.8rem; }
        .card-title { font-size: 1.4rem; margin: 0 0 1rem 0; color: var(--app-text-main); }
        .card-meta { display: flex; flex-direction: column; gap: 0.8rem; margin-bottom: 2rem; color: var(--app-text-sub); }
        .meta-item { display: flex; align-items: center; gap: 0.8rem; font-size: 0.95rem; }
        .card-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 1.5rem; border-top: 1px solid var(--app-border); }
        .attendee-count { display: flex; align-items: center; gap: 0.6rem; font-size: 0.85rem; color: var(--app-text-sub); }
        .count-dot { width: 6px; height: 6px; background: var(--app-accent); border-radius: 50%; }
        .view-more { background: transparent; border: none; color: var(--app-accent); font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 0.3rem; }
        .skeleton-card { height: 400px; background: var(--app-card-bg); border-radius: 24px; animation: pulse 1.5s infinite; border: 1px solid var(--app-border); }
        @keyframes pulse { 0% { opacity: 0.5; } 50% { opacity: 0.8; } 100% { opacity: 0.5; } }
      `}</style>
    </div>
  );
};

export default UserEventDetails;
