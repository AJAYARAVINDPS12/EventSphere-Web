import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldCheck, CheckCircle2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import UserNavbar from './user-navbar';
import { updateUserPassword } from '../../services/authService';

const UserChangePassword = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false
    });
    const [status, setStatus] = useState({ type: null, message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const toggleShow = (field) => {
        setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setStatus({ type: null, message: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.newPassword !== form.confirmPassword) {
            setStatus({ type: 'error', message: 'New passwords do not match!' });
            return;
        }

        setIsSubmitting(true);
        try {
            const email = localStorage.getItem('userEmail');
            if (!email) {
                setStatus({ type: 'error', message: 'Session expired. Please login again.' });
                return;
            }

            const res = await updateUserPassword({
                email,
                currentPassword: form.currentPassword,
                newPassword: form.newPassword
            });

            if (res.data.token === 'success-token') {
                setStatus({ type: 'success', message: 'Password updated successfully!' });
                setTimeout(() => navigate('/user-profile'), 2000);
            } else {
                setStatus({ type: 'error', message: res.data.message || 'Update failed' });
            }
        } catch (err) {
            console.error("Password Update Error:", err);
            setStatus({ type: 'error', message: 'Server error. Please try again later.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="dashboard-layout">
            <UserNavbar />
            
            <main className="main-content">
                <header className="top-header">
                    <button className="back-link" onClick={() => navigate('/user-profile')}>
                        <ArrowLeft size={18} /> Back to Profile
                    </button>
                    <div className="header-badge">Security Center</div>
                </header>

                <div className="password-container">
                    <div className="password-card">
                        <div className="card-header">
                            <div className="icon-box"><ShieldCheck size={32} /></div>
                            <h1>Change Password</h1>
                            <p>Update your account security with a strong, unique password.</p>
                        </div>

                        {status.message && (
                            <div className={`status-banner ${status.type}`}>
                                {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                                {status.message}
                            </div>
                        )}

                        <form className="password-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label><Lock size={16} /> Current Password</label>
                                <div className="input-wrapper">
                                    <input 
                                        type={showPasswords.current ? "text" : "password"} 
                                        name="currentPassword"
                                        placeholder="Enter current password" 
                                        value={form.currentPassword}
                                        onChange={handleChange}
                                        required
                                    />
                                    <button type="button" className="toggle-view" onClick={() => toggleShow('current')}>
                                        {showPasswords.current ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div className="form-divider"></div>

                            <div className="form-group">
                                <label><Lock size={16} /> New Password</label>
                                <div className="input-wrapper">
                                    <input 
                                        type={showPasswords.new ? "text" : "password"} 
                                        name="newPassword"
                                        placeholder="Minimum 8 characters" 
                                        value={form.newPassword}
                                        onChange={handleChange}
                                        required
                                        minLength={8}
                                    />
                                    <button type="button" className="toggle-view" onClick={() => toggleShow('new')}>
                                        {showPasswords.new ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div className="form-group">
                                <label><Lock size={16} /> Confirm New Password</label>
                                <div className="input-wrapper">
                                    <input 
                                        type={showPasswords.confirm ? "text" : "password"} 
                                        name="confirmPassword"
                                        placeholder="Repeat new password" 
                                        value={form.confirmPassword}
                                        onChange={handleChange}
                                        required
                                    />
                                    <button type="button" className="toggle-view" onClick={() => toggleShow('confirm')}>
                                        {showPasswords.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div className="security-tips">
                                <h3>Password Requirements:</h3>
                                <ul>
                                    <li>Use at least 8 characters</li>
                                    <li>Mix letters, numbers, and symbols</li>
                                    <li>Avoid using personal information</li>
                                </ul>
                            </div>

                            <button type="submit" className="save-btn" disabled={isSubmitting}>
                                {isSubmitting ? 'Updating Account...' : 'Update Password'}
                            </button>
                        </form>
                    </div>
                </div>
            </main>

            <style>{`
                .back-link { 
                    display: flex; align-items: center; gap: 0.8rem; background: none; border: none; 
                    color: var(--app-text-sub); cursor: pointer; font-weight: 500; font-size: 0.95rem;
                    transition: color 0.3s;
                }
                .back-link:hover { color: var(--app-accent); }

                .header-badge {
                    padding: 0.4rem 1rem; background: rgba(16, 185, 129, 0.1); color: var(--app-accent);
                    border-radius: 20px; font-size: 0.8rem; font-weight: 700; text-transform: uppercase;
                }

                .password-container {
                    flex-grow: 1; display: flex; align-items: center; justify-content: center; padding: 4rem;
                    background: var(--app-bg);
                }

                .password-card {
                    width: 100%; max-width: 520px; background: var(--app-card-bg);
                    border: 1px solid var(--app-border); border-radius: 30px; padding: 3rem;
                    box-shadow: 0 40px 80px rgba(0,0,0,0.1);
                    transition: all 0.3s ease;
                }

                .card-header { text-align: center; margin-bottom: 3rem; }
                .icon-box { 
                    width: 70px; height: 70px; background: rgba(16, 185, 129, 0.1); color: var(--app-accent);
                    border-radius: 20px; display: flex; align-items: center; justify-content: center;
                    margin: 0 auto 1.5rem auto;
                }
                .card-header h1 { font-size: 2rem; margin-bottom: 0.8rem; color: var(--app-text-main); }
                .card-header p { color: var(--app-text-sub); line-height: 1.6; font-size: 0.95rem; }

                .status-banner {
                    display: flex; align-items: center; gap: 1rem; padding: 1.2rem;
                    border-radius: 15px; margin-bottom: 2rem; font-weight: 600; font-size: 0.9rem;
                    animation: fadeIn 0.3s ease;
                }
                .status-banner.success { background: rgba(16, 185, 129, 0.1); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.2); }
                .status-banner.error { background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.2); }

                .password-form { display: flex; flex-direction: column; gap: 1.8rem; }
                .form-divider { height: 1px; background: var(--app-border); margin: 0.5rem 0; opacity: 0.5; }

                .form-group label { display: flex; align-items: center; gap: 0.8rem; color: var(--app-text-sub); font-size: 0.85rem; margin-bottom: 0.8rem; }
                
                .input-wrapper { position: relative; width: 100%; }
                .input-wrapper input {
                    width: 100%; background: var(--app-bg); border: 1px solid var(--app-border);
                    color: var(--app-text-main); padding: 1rem 3.5rem 1rem 1.2rem; border-radius: 12px; outline: none; transition: all 0.3s;
                }
                .input-wrapper input:focus { border-color: var(--app-accent); box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1); }

                .toggle-view {
                    position: absolute; right: 1.2rem; top: 50%; transform: translateY(-50%);
                    background: none; border: none; color: var(--app-text-sub); cursor: pointer; display: flex;
                    align-items: center; justify-content: center; transition: color 0.3s; padding: 0.5rem;
                }
                .toggle-view:hover { color: var(--app-accent); }

                .security-tips { background: var(--app-bg); padding: 1.5rem; border-radius: 15px; border: 1px solid var(--app-border); }
                .security-tips h3 { font-size: 0.85rem; color: var(--app-text-sub); margin-bottom: 0.8rem; }
                .security-tips ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; }
                .security-tips li { font-size: 0.8rem; color: var(--app-text-sub); display: flex; align-items: center; gap: 0.6rem; }
                .security-tips li::before { content: '•'; color: var(--app-accent); font-weight: bold; }

                .save-btn {
                    padding: 1.2rem; background: var(--app-accent); color: white; border: none; border-radius: 15px;
                    font-size: 1.1rem; font-weight: 800; cursor: pointer; transition: all 0.3s;
                    box-shadow: 0 10px 20px rgba(16, 185, 129, 0.2);
                }
                .save-btn:hover:not(:disabled) { transform: translateY(-3px); filter: brightness(1.1); }
                .save-btn:disabled { opacity: 0.6; cursor: not-allowed; }

                @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
                @media (max-width: 768px) { .password-container { padding: 2rem; } .password-card { padding: 2rem; } }
            `}</style>
        </div>
    );
};

export default UserChangePassword;
