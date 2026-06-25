import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Mail, Phone, School, User, Calendar, ArrowLeft, Award, BookOpen, Clock } from 'lucide-react';
import AdminNavbar from './admin-navbar';
import { getUserProfile } from '../../services/authService';

const AdminUserProfileView = () => {
  const { email } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getUserProfile(email);
        if (res.data) {
          setProfile(res.data);
        }
      } catch (err) {
        console.error("Error fetching user profile:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, [email]);

  if (isLoading) {
    return (
      <div className="admin-layout">
        <AdminNavbar />
        <main className="admin-main">
          <div className="loading-container">Loading user profile...</div>
        </main>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="admin-layout">
        <AdminNavbar />
        <main className="admin-main">
          <div className="error-container">
            <h2>User Not Found</h2>
            <button onClick={() => navigate(-1)} className="back-btn">Go Back</button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <AdminNavbar />
      
      <main className="admin-main">
        <header className="admin-header">
          <div className="header-left">
            <button onClick={() => navigate(-1)} className="icon-btn back-nav">
              <ArrowLeft size={20} />
            </button>
            <div className="header-title">
              <h1>User Profile</h1>
              <span className="profile-subtitle">Reviewing participant details</span>
            </div>
          </div>
        </header>

        <section className="profile-view-content">
          <div className="profile-hero-card card">
            <div className="hero-content">
              <div className="profile-avatar-large">
                {profile.name?.charAt(0).toUpperCase()}
              </div>
              <div className="hero-text">
                <h2>{profile.name}</h2>
                <div className="hero-status">
                  <span className="email-chip"><Mail size={14} /> {profile.email}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="profile-details-grid">
            <div className="details-card card">
              <h3><User size={18} /> Personal Information</h3>
              <div className="detail-row">
                <div className="detail-item">
                  <label>Full Name</label>
                  <span>{profile.name}</span>
                </div>
                <div className="detail-item">
                  <label>Contact Email</label>
                  <span>{profile.email}</span>
                </div>
              </div>
              <div className="detail-row">
                <div className="detail-item">
                  <label>Phone Number</label>
                  <span>{profile.phone || 'Not provided'}</span>
                </div>
                <div className="detail-item">
                  <label>College/Institution</label>
                  <span>{profile.college || 'Not provided'}</span>
                </div>
              </div>
            </div>

            <div className="details-card card">
              <h3><BookOpen size={18} /> About / Bio</h3>
              <div className="bio-content">
                <p>{profile.bio || 'This user has not provided a bio yet.'}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style>{`
        .admin-layout {
          display: flex;
          min-height: 100vh;
          background: var(--admin-bg-gradient);
          color: var(--admin-text-main);
        }

        .admin-main { flex: 1; display: flex; flex-direction: column; }

        .admin-header {
          display: flex; justify-content: space-between; align-items: center;
          padding: 1.5rem 3rem; background: var(--admin-header-bg);
          border-bottom: 1px solid var(--admin-border);
        }

        .header-left { display: flex; align-items: center; gap: 1.5rem; }
        .back-nav { 
          background: var(--admin-bg); color: var(--admin-text-main); border: 1px solid var(--admin-border);
          padding: 0.6rem; border-radius: 10px; cursor: pointer; transition: all 0.2s;
        }
        .back-nav:hover { background: rgba(59, 130, 246, 0.05); color: var(--admin-accent); border-color: var(--admin-accent); }
        .header-title h1 { font-size: 1.5rem; margin: 0; }
        .profile-subtitle { color: var(--admin-accent); font-size: 0.9rem; }

        .profile-view-content { padding: 3rem; max-width: 1000px; margin: 0 auto; width: 100%; }

        .card { background: var(--admin-card-bg); border: 1px solid var(--admin-border); border-radius: 16px; padding: 2rem; margin-bottom: 2rem; }

        .profile-hero-card { background: linear-gradient(135deg, var(--admin-card-bg), rgba(59, 130, 246, 0.05)); }
        .hero-content { display: flex; align-items: center; gap: 2.5rem; }
        .profile-avatar-large {
          width: 100px; height: 100px; background: var(--admin-accent); border-radius: 24px;
          display: flex; align-items: center; justify-content: center; font-size: 3rem;
          font-weight: 700; color: white; box-shadow: 0 10px 20px rgba(59, 130, 246, 0.2);
        }
        .hero-text h2 { font-size: 2.5rem; margin: 0 0 0.8rem 0; }
        .email-chip {
          display: flex; align-items: center; gap: 0.6rem; background: var(--admin-bg);
          padding: 0.5rem 1rem; border-radius: 30px; font-size: 0.95rem; border: 1px solid var(--admin-border);
        }

        .profile-details-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 2rem; }

        .details-card h3 { 
          display: flex; align-items: center; gap: 0.8rem; font-size: 1.1rem;
          margin: 0 0 1.5rem 0; padding-bottom: 1rem; border-bottom: 1px solid var(--admin-border);
        }

        .detail-row { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem; }
        .detail-item label { display: block; font-size: 0.8rem; color: var(--admin-text-sub); text-transform: uppercase; margin-bottom: 0.5rem; }
        .detail-item span { font-size: 1.1rem; font-weight: 500; }

        .bio-content p { line-height: 1.8; color: var(--admin-text-sub); }

        .loading-container, .error-container { padding: 10rem; text-align: center; }

        @media (max-width: 900px) {
          .profile-details-grid { grid-template-columns: 1fr; }
          .detail-row { grid-template-columns: 1fr; gap: 1.5rem; }
        }
      `}</style>
    </div>
  );
};

export default AdminUserProfileView;
