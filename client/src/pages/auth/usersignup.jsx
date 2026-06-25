import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Lock, Mail, User as UserIcon } from 'lucide-react';
import { registerUser } from '../../services/authService';

const UserSignup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await registerUser(form);
      if (res.data.message === "User registered successfully") {
        setSuccess("Account created successfully! You can now log in.");
        setTimeout(() => {
          navigate('/user-login');
        }, 1500);
      } else {
        setError(res.data.message || "Signup failed");
      }
    } catch (err) {
      setError("Signup failed. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="user-signup-selection-wrapper">
      <div className="auth-container">
        <button className="back-btn" onClick={() => navigate('/')}>
          <ArrowLeft size={20} /> Back
        </button>

        <div className="auth-card">
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Join thousands of others and discover amazing events.</p>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <UserIcon size={18} className="input-icon" />
              <input 
                type="text" 
                name="name"
                placeholder="Full Name" 
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <Mail size={18} className="input-icon" />
              <input 
                type="email" 
                name="email"
                placeholder="Email Address" 
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <Lock size={18} className="input-icon" />
              <input 
                type="password" 
                name="password"
                placeholder="Password" 
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
            <button className="submit-btn user-btn" disabled={isLoading || success}>
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="auth-footer">
            Already have an account? <Link to="/user-login">Log In</Link>
          </div>
        </div>

        <style>{`
          .user-signup-selection-wrapper {
            width: 100%;
            min-height: 100vh;
            background: #0f172a;
          }

          .user-signup-selection-wrapper .auth-container {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            color: white;
            width: 100%;
            padding: 1rem;
          }

          .user-signup-selection-wrapper .back-btn {
            position: absolute;
            top: 2rem;
            left: 2rem;
            background: none;
            border: none;
            color: #94a3b8;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-weight: 500;
            transition: all 0.3s;
          }

          .user-signup-selection-wrapper .back-btn:hover {
            color: white;
            transform: translateX(-5px);
          }

          .user-signup-selection-wrapper .auth-card {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(16px);
            padding: 3rem;
            border-radius: 24px;
            width: 100%;
            max-width: 440px;
            animation: slideUp 0.6s ease-out;
            font-family: 'Outfit', sans-serif;
          }

          .user-signup-selection-wrapper .auth-title {
            font-size: 2.2rem;
            margin-bottom: 0.5rem;
            text-align: center;
          }

          .user-signup-selection-wrapper .auth-subtitle {
            color: #94a3b8;
            text-align: center;
            margin-bottom: 2.5rem;
            font-size: 1rem;
          }

          .user-signup-selection-wrapper .error-message {
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.3);
            color: #ef4444;
            padding: 0.75rem 1rem;
            border-radius: 8px;
            margin-bottom: 1.5rem;
            font-size: 0.9rem;
            text-align: center;
          }

          .user-signup-selection-wrapper .success-message {
            background: rgba(16, 185, 129, 0.1);
            border: 1px solid rgba(16, 185, 129, 0.3);
            color: #10b981;
            padding: 0.75rem 1rem;
            border-radius: 8px;
            margin-bottom: 1.5rem;
            font-size: 0.9rem;
            text-align: center;
          }

          .user-signup-selection-wrapper .auth-form {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
          }

          .user-signup-selection-wrapper .form-group {
            position: relative;
          }

          .user-signup-selection-wrapper .input-icon {
            position: absolute;
            left: 1.2rem;
            top: 50%;
            transform: translateY(-50%);
            color: #64748b;
          }

          .user-signup-selection-wrapper input {
            width: 100%;
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 1.1rem 1.1rem 1.1rem 3.5rem;
            border-radius: 12px;
            color: white;
            font-size: 1rem;
            transition: all 0.3s;
          }

          .user-signup-selection-wrapper input:focus {
            outline: none;
            border-color: #10b981;
            box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1);
            background: rgba(255, 255, 255, 0.05);
          }

          .user-signup-selection-wrapper .submit-btn {
            padding: 1rem;
            border-radius: 12px;
            border: none;
            font-weight: 600;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.3s;
            margin-top: 1rem;
            width: 100%;
          }

          .user-signup-selection-wrapper .submit-btn:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }

          .user-signup-selection-wrapper .user-btn {
            background: #10b981;
            color: white;
            box-shadow: 0 4px 14px rgba(16, 185, 129, 0.4);
          }

          .user-signup-selection-wrapper .submit-btn:not(:disabled):hover {
            transform: translateY(-2px);
            filter: brightness(1.1);
          }

          .user-signup-selection-wrapper .auth-footer {
            margin-top: 2rem;
            text-align: center;
            color: #94a3b8;
            font-size: 0.95rem;
          }

          .user-signup-selection-wrapper .auth-footer a {
            color: #10b981;
            font-weight: 600;
            margin-left: 0.5rem;
            transition: all 0.3s;
          }

          .user-signup-selection-wrapper .auth-footer a:hover {
            text-decoration: underline;
          }

          @keyframes slideUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>
    </div>
  );
};

export default UserSignup;