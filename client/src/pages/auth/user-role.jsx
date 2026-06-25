import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, ShieldCheck } from 'lucide-react';

const UserRole = () => {
  const navigate = useNavigate();

  return (
    <div className="user-role-selection-wrapper">
      <div className="role-selection-container">
        <div className="role-header">
          <h1>Welcome !</h1>
          <p>Please select your account type to proceed.</p>
        </div>

        <div className="role-options">
          {/* Admin Card */}
          <div 
            className="role-card admin-card"
            onClick={() => navigate('/admin-login')}
          >
            <div className="role-icon admin-icon">
              <ShieldCheck size={48} color="#6366f1" />
            </div>
            <h2 className="role-title">Administrator</h2>
            <p className="role-description">Manage events, users, and oversee the entire system.</p>
            <button className="role-button admin-btn">Login as Admin</button>
          </div>

          {/* User Card */}
          <div 
            className="role-card user-card"
            onClick={() => navigate('/user-login')}
          >
            <div className="role-icon user-icon">
              <User size={48} color="#10b981" />
            </div>
            <h2 className="role-title">General User</h2>
            <p className="role-description">Discover, register, and experience amazing events.</p>
            <button className="role-button user-btn">Proceed as User</button>
          </div>
        </div>
      
        <footer className="role-footer">
          © {new Date().getFullYear()} Event Sphere. Built for events, powered by you.
        </footer>

        {/* Styled Components-like CSS - directly in file for portability and demo */}
        <style>{`
          .user-role-selection-wrapper {
            width: 100%;
            min-height: 100vh;
            background: #0f172a; /* Ensure a stable background for the selection page */
          }

          .user-role-selection-wrapper .role-selection-container {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            color: white;
            width: 100%;
          }

          .user-role-selection-wrapper .role-header {
            text-align: center;
            margin-bottom: 4rem;
            animation: fadeIn 0.8s ease-out;
          }

          .user-role-selection-wrapper .role-header h1 {
            font-size: 3.5rem;
            margin-bottom: 1rem;
            background: linear-gradient(135deg, #fff 0%, #6366f1 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-family: 'Outfit', sans-serif;
          }

          .user-role-selection-wrapper .role-header p {
            font-size: 1.2rem;
            color: #94a3b8;
            max-width: 500px;
            margin: 0 auto;
          }

          .user-role-selection-wrapper .role-options {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 2.5rem;
            width: 100%;
            max-width: 900px;
            perspective: 1000px;
          }

          .user-role-selection-wrapper .role-card {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(16px);
            padding: 3rem 2rem;
            border-radius: 24px;
            text-align: center;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            display: flex;
            flex-direction: column;
            align-items: center;
            position: relative;
            overflow: hidden;
          }

          .user-role-selection-wrapper .role-card::after {
            content: "";
            position: absolute;
            inset: 0;
            background: radial-gradient(circle at top right, rgba(99, 102, 241, 0.1), transparent 70%);
            opacity: 0;
            transition: opacity 0.4s;
          }

          .user-role-selection-wrapper .role-card:hover {
            transform: translateY(-10px) rotateX(5deg);
            background: rgba(255, 255, 255, 0.06);
            border-color: rgba(99, 102, 241, 0.4);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
          }

          .user-role-selection-wrapper .role-card:hover::after {
            opacity: 1;
          }

          .user-role-selection-wrapper .role-icon {
            width: 96px;
            height: 96px;
            background: rgba(255, 255, 255, 0.03);
            border-radius: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 2rem;
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            border: 1px solid rgba(255, 255, 255, 0.1);
          }

          .user-role-selection-wrapper .role-card:hover .role-icon {
            transform: scale(1.1) rotate(5deg);
          }

          .user-role-selection-wrapper .role-title {
            font-size: 1.8rem;
            margin-bottom: 1rem;
            font-weight: 700;
          }

          .user-role-selection-wrapper .role-description {
            color: #94a3b8;
            margin-bottom: 2.5rem;
            font-size: 1rem;
            line-height: 1.6;
          }

          .user-role-selection-wrapper .role-button {
            padding: 0.8rem 2rem;
            border-radius: 12px;
            border: none;
            font-weight: 600;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.3s;
            margin-top: auto;
            width: 100%;
          }

          .user-role-selection-wrapper .admin-btn {
            background: #6366f1;
            color: white;
            box-shadow: 0 4px 14px rgba(99, 102, 241, 0.4);
          }

          .user-role-selection-wrapper .user-btn {
            background: #10b981;
            color: white;
            box-shadow: 0 4px 14px rgba(16, 185, 129, 0.4);
          }

          .user-role-selection-wrapper .role-button:hover {
            transform: translateY(-2px);
            filter: brightness(1.1);
          }

          .user-role-selection-wrapper .role-footer {
            margin-top: 5rem;
            color: #475569;
            font-size: 0.9rem;
            letter-spacing: 0.5px;
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @media (max-width: 640px) {
            .user-role-selection-wrapper .role-options {
              grid-template-columns: 1fr;
            }
            
            .user-role-selection-wrapper .role-header h1 {
              font-size: 2.5rem;
            }
          }
        `}</style>
      </div>
    </div>
  );
};

export default UserRole;
