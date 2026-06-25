import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Shield, Camera, Save, Phone, GraduationCap } from 'lucide-react';
import UserNavbar from './user-navbar';
import { getUserProfile, updateUserProfile } from '../../services/authService';

const UserEditProfile = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        college: '',
        bio: ''
    });

    useEffect(() => {
        // Apply theme on load
        const savedTheme = localStorage.getItem('appTheme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);

        const fetchProfile = async () => {
            try {
                const loggedInEmail = localStorage.getItem('userEmail');
                if (!loggedInEmail) {
                    navigate('/user-login');
                    return;
                }

                const res = await getUserProfile(loggedInEmail);
                if (res.data) {
                    setFormData({
                        name: res.data.name || '',
                        email: res.data.email || '',
                        phone: res.data.phone || '',
                        college: res.data.college || '',
                        bio: res.data.bio || ''
                    });
                }
            } catch (err) {
                console.error("Failed to fetch profile for editing:", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProfile();
    }, [navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            await updateUserProfile(formData);
            alert("Profile updated successfully!");
            navigate('/user-profile');
        } catch (err) {
            console.error("Update failed:", err);
            alert("Failed to update profile. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) return <div className="loading-screen">Preparing your profile...</div>;

    return (
        <div className="dashboard-layout">
            <UserNavbar />
            
            <main className="main-content">
                <header className="top-header">
                    <button className="back-link" onClick={() => navigate('/user-profile')}>
                        <ArrowLeft size={18} /> Back to Profile
                    </button>
                    <div className="header-badge">Profile Customization</div>
                </header>

                <section className="edit-container">
                    <div className="edit-card">
                        <div className="card-header">
                            <div className="avatar-preview">
                                <div className="large-avatar">{formData.name.charAt(0)}</div>
                                <button className="camera-btn"><Camera size={20} /></button>
                            </div>
                            <h2>Personal Information</h2>
                            <p>Update your details to maintain a professional profile.</p>
                        </div>

                        <form className="edit-form" onSubmit={handleSubmit}>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label><User size={16} /> Full Name</label>
                                    <input 
                                        type="text" 
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Your full name"
                                        required
                                    />
                                </div>
                                
                                <div className="form-group">
                                    <label><Mail size={16} /> Email Address</label>
                                    <input 
                                        type="email" 
                                        name="email"
                                        value={formData.email}
                                        disabled
                                        className="disabled-input"
                                    />
                                    <span className="input-note">Email cannot be changed</span>
                                </div>

                                <div className="form-group">
                                    <label><Phone size={16} /> Phone Number</label>
                                    <input 
                                        type="tel" 
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+91 XXXXX XXXXX"
                                    />
                                </div>

                                <div className="form-group">
                                    <label><GraduationCap size={16} /> College / Institute</label>
                                    <input 
                                        type="text" 
                                        name="college"
                                        value={formData.college}
                                        onChange={handleChange}
                                        placeholder="Enter your college name"
                                    />
                                </div>

                                <div className="form-group full-width">
                                    <label>Short Bio</label>
                                    <textarea 
                                        name="bio"
                                        value={formData.bio}
                                        onChange={handleChange}
                                        placeholder="Tell us a little about yourself..."
                                        rows="4"
                                    />
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="button" className="cancel-btn" onClick={() => navigate('/user-profile')}>Cancel</button>
                                <button type="submit" className="save-changes-btn" disabled={isSaving}>
                                    {isSaving ? 'Updating...' : (
                                        <>
                                            <Save size={18} /> Save Changes
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </section>
            </main>

            <style>{`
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
                }

                .back-link {
                    display: flex;
                    align-items: center;
                    gap: 0.8rem;
                    background: none;
                    border: none;
                    color: var(--app-text-sub);
                    cursor: pointer;
                    font-weight: 500;
                    transition: color 0.3s;
                }
                .back-link:hover { color: var(--app-accent); }

                .header-badge {
                    padding: 0.4rem 1rem;
                    background: rgba(16, 185, 129, 0.1);
                    color: var(--app-accent);
                    border-radius: 20px;
                    font-size: 0.8rem;
                    font-weight: 700;
                    text-transform: uppercase;
                }

                .edit-container { padding: 3rem; max-width: 900px; margin: 0 auto; width: 100%; }

                .edit-card {
                    background: var(--app-card-bg);
                    border: 1px solid var(--app-border);
                    border-radius: 30px;
                    padding: 3rem;
                    box-shadow: 0 20px 50px rgba(0,0,0,0.1);
                    transition: all 0.3s ease;
                }

                .card-header { text-align: center; margin-bottom: 3rem; }
                
                .avatar-preview {
                    position: relative;
                    width: 120px;
                    height: 120px;
                    margin: 0 auto 1.5rem;
                }

                .large-avatar {
                    width: 100%;
                    height: 100%;
                    background: var(--app-accent);
                    border-radius: 35px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 3rem;
                    font-weight: 800;
                    color: white;
                    border: 4px solid var(--app-bg);
                }

                .camera-btn {
                    position: absolute;
                    bottom: -5px;
                    right: -5px;
                    background: var(--app-accent);
                    color: white;
                    border: none;
                    width: 40px;
                    height: 40px;
                    border-radius: 12px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
                }

                .card-header h2 { font-size: 1.8rem; margin-bottom: 0.5rem; color: var(--app-text-main); }
                .card-header p { color: var(--app-text-sub); font-size: 0.95rem; }

                .edit-form { display: flex; flex-direction: column; gap: 2rem; }
                .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
                .full-width { grid-column: 1 / -1; }

                .form-group label {
                    display: flex;
                    align-items: center;
                    gap: 0.8rem;
                    color: var(--app-text-sub);
                    font-size: 0.85rem;
                    margin-bottom: 0.8rem;
                    font-weight: 600;
                }

                .form-group input, .form-group textarea {
                    width: 100%;
                    background: var(--app-bg);
                    border: 1px solid var(--app-border);
                    color: var(--app-text-main);
                    padding: 1rem 1.2rem;
                    border-radius: 12px;
                    outline: none;
                    transition: all 0.3s;
                    font-family: inherit;
                }

                .form-group input:focus, .form-group textarea:focus {
                    border-color: var(--app-accent);
                    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
                }

                .disabled-input { opacity: 0.6; cursor: not-allowed; background: rgba(0,0,0,0.05) !important; }
                .input-note { display: block; font-size: 0.75rem; color: var(--app-text-sub); margin-top: 0.5rem; }

                .form-actions {
                    display: flex;
                    justify-content: flex-end;
                    gap: 1.5rem;
                    padding-top: 2rem;
                    border-top: 1px solid var(--app-border);
                }

                .cancel-btn {
                    padding: 0.8rem 2rem;
                    background: transparent;
                    border: 1px solid var(--app-border);
                    color: var(--app-text-sub);
                    border-radius: 12px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s;
                }
                .cancel-btn:hover { background: rgba(0,0,0,0.05); color: var(--app-text-main); }

                .save-changes-btn {
                    padding: 0.8rem 2.5rem;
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
                    box-shadow: 0 10px 20px rgba(16, 185, 129, 0.2);
                }
                .save-changes-btn:hover:not(:disabled) { transform: translateY(-2px); filter: brightness(1.1); }
                .save-changes-btn:disabled { opacity: 0.6; cursor: not-allowed; }

                .loading-screen {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--app-bg);
                    color: var(--app-text-sub);
                    font-size: 1.2rem;
                }

                @media (max-width: 768px) {
                    .form-grid { grid-template-columns: 1fr; }
                    .edit-card { padding: 2rem; }
                    .edit-container { padding: 1.5rem; }
                }
            `}</style>
        </div>
    );
};

export default UserEditProfile;
