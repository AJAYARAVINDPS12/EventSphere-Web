import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, Calendar, MapPin, CheckCircle, ShieldCheck } from 'lucide-react';
import { getEventById } from '../../services/eventService';
import { registerFreeEvent } from '../../services/registrationService';

const UserFreeRegistration = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        userName: '',
        userEmail: '',
        userPhone: '',
        collegeId: ''
    });

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const res = await getEventById(id);
                if (res.data) setEvent(res.data);
                
                const savedEmail = localStorage.getItem('userEmail');
                if (savedEmail) setFormData(prev => ({...prev, userEmail: savedEmail}));
            } catch (err) {
                console.error("Failed to fetch event for registration:", event);
            } finally {
                setIsLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            const registrationPayload = {
                eventId: event.id || event._id,
                eventTitle: event.title,
                eventDate: event.date,
                eventLocation: event.location,
                ...formData
            };
            
            await registerFreeEvent(registrationPayload);
            alert('Registration Successful! Redirecting to dashboard...');
            navigate('/user-enrolled-events');
        } catch (err) {
            console.error("Registration Error:", err);
            alert('Registration failed. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) return <div className="loading-fullscreen">Confirming Event Details...</div>;

    return (
        <div className="registration-view">
            <div className="registration-card">
                <header className="reg-header">
                    <button className="back-btn" onClick={() => navigate(-1)}><ArrowLeft size={18} /></button>
                    <h2>Confirm Free Registration</h2>
                </header>

                <div className="reg-content">
                    <div className="event-summary-box">
                        <div className="summary-image">
                            {event?.banner ? <img src={event.banner} alt="event" /> : <div className="placeholder"><Calendar size={30} /></div>}
                        </div>
                        <div className="summary-details">
                            <h3>{event?.title}</h3>
                            <div className="summary-meta">
                                <span><Calendar size={14} /> {event?.date}</span>
                                <span><MapPin size={14} /> {event?.location}</span>
                            </div>
                        </div>
                        <div className="price-badge">FREE</div>
                    </div>

                    <form className="reg-form" onSubmit={handleSubmit}>
                        <div className="form-grid">
                            <div className="input-group">
                                <label><User size={16} /> Full Name</label>
                                <input 
                                    type="text" 
                                    placeholder="Enter your name" 
                                    required 
                                    value={formData.userName}
                                    onChange={(e) => setFormData({...formData, userName: e.target.value})}
                                />
                            </div>
                            <div className="input-group">
                                <label><Mail size={16} /> Gmail Address</label>
                                <input 
                                    type="email" 
                                    placeholder="Enter your gmail" 
                                    required 
                                    value={formData.userEmail}
                                    onChange={(e) => setFormData({...formData, userEmail: e.target.value})}
                                />
                            </div>
                            <div className="input-group">
                                <label><Phone size={16} /> Phone Number</label>
                                <input 
                                    type="tel" 
                                    placeholder="Enter your mobile" 
                                    required 
                                    value={formData.userPhone}
                                    onChange={(e) => setFormData({...formData, userPhone: e.target.value})}
                                />
                            </div>
                            <div className="input-group">
                                <label><ShieldCheck size={16} /> College ID (Optional)</label>
                                <input 
                                    type="text" 
                                    placeholder="Enter ID number" 
                                    value={formData.collegeId}
                                    onChange={(e) => setFormData({...formData, collegeId: e.target.value})}
                                />
                            </div>
                        </div>

                        <div className="policy-note">
                            <CheckCircle size={16} color="#10b981" />
                            <p>By registering, you agree to follow the event guidelines and attendance rules.</p>
                        </div>

                        <button type="submit" className="confirm-btn" disabled={isSubmitting}>
                            {isSubmitting ? 'Processing...' : 'Confirm Registration'}
                        </button>
                    </form>
                </div>
            </div>

            <style>{`
                .registration-view {
                    min-height: 100vh;
                    background: var(--app-bg);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem;
                    color: var(--app-text-main);
                    transition: all 0.3s ease;
                }

                .registration-card {
                    width: 100%;
                    max-width: 800px;
                    background: var(--app-card-bg);
                    border: 1px solid var(--app-border);
                    border-radius: 30px;
                    padding: 3rem;
                    box-shadow: 0 30px 60px rgba(0,0,0,0.1);
                }

                .reg-header { display: flex; align-items: center; gap: 2rem; margin-bottom: 3rem; color: var(--app-text-main); }
                .reg-header h2 { font-size: 1.8rem; margin: 0; }
                
                .back-btn {
                    width: 40px; height: 40px; border-radius: 12px;
                    background: var(--app-bg);
                    border: 1px solid var(--app-border);
                    color: var(--app-text-main); cursor: pointer;
                    display: flex; align-items: center; justify-content: center;
                    transition: all 0.3s;
                }
                .back-btn:hover { border-color: var(--app-accent); background: rgba(16, 185, 129, 0.05); }

                .event-summary-box {
                    background: var(--app-bg);
                    border: 1px solid var(--app-border);
                    border-radius: 20px;
                    padding: 1.5rem;
                    display: flex; align-items: center; gap: 1.5rem;
                    margin-bottom: 3rem;
                }

                .summary-image { width: 100px; height: 100px; border-radius: 15px; overflow: hidden; border: 1px solid var(--app-border); }
                .summary-image img { width: 100%; height: 100%; object-fit: cover; }
                .placeholder { width: 100%; height: 100%; background: var(--app-card-bg); display: flex; align-items: center; justify-content: center; color: var(--app-text-sub); opacity: 0.2; }

                .summary-details h3 { font-size: 1.3rem; margin: 0 0 0.5rem 0; color: var(--app-text-main); }
                .summary-meta { display: flex; gap: 1.5rem; color: var(--app-text-sub); font-size: 0.9rem; }
                .summary-meta span { display: flex; align-items: center; gap: 0.5rem; }

                .price-badge { margin-left: auto; padding: 0.6rem 1.2rem; background: var(--app-accent); border-radius: 12px; font-weight: 800; color: white; }

                .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2.5rem; }
                .input-group label { display: flex; align-items: center; gap: 0.8rem; color: var(--app-text-sub); font-size: 0.9rem; margin-bottom: 0.8rem; }
                .input-group input {
                    width: 100%; background: var(--app-bg); border: 1px solid var(--app-border);
                    color: var(--app-text-main); padding: 1rem 1.2rem; border-radius: 12px; outline: none; transition: all 0.3s;
                }
                .input-group input:focus { border-color: var(--app-accent); box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1); }

                .policy-note { display: flex; gap: 1rem; align-items: center; margin-bottom: 3rem; color: var(--app-text-sub); font-size: 0.9rem; }
                .policy-note p { margin: 0; }

                .confirm-btn {
                    width: 100%; padding: 1.2rem; background: var(--app-accent); color: white; border: none;
                    border-radius: 15px; font-size: 1.1rem; font-weight: 800; cursor: pointer;
                    box-shadow: 0 10px 20px rgba(16, 185, 129, 0.2); transition: all 0.3s;
                }
                .confirm-btn:hover { filter: brightness(1.1); transform: translateY(-2px); }

                .loading-fullscreen { min-height: 100vh; background: var(--app-bg); display: flex; align-items: center; justify-content: center; color: var(--app-text-sub); font-size: 1.2rem; }
            `}</style>
        </div>
    );
};

export default UserFreeRegistration;
