import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Shield, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import UserNavbar from './user-navbar';
import { getEventById } from '../../services/eventService';
import { registerPaidEvent } from '../../services/registrationService';

const UserPaidRegistration = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState(1); // 1: Info, 2: Payment, 3: Success

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await getEventById(id);
        if (res.data) setEvent(res.data);
      } catch (err) {
        console.error("Failed to load event details:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const handlePayment = async () => {
    if (!event) return;
    
    setIsProcessing(true);
    setStep(2);
    
    const registrationData = {
      eventId: event.id || event._id,
      eventTitle: event.title,
      eventDate: event.date,
      eventLocation: event.location,
      eventPrice: event.price,
      userName: localStorage.getItem('userName'),
      userEmail: localStorage.getItem('userEmail'),
      transactionId: 'TXN_' + Math.random().toString(36).substr(2, 9).toUpperCase()
    };

    try {
      await registerPaidEvent(registrationData);
      setTimeout(() => {
        setStep(3);
        setIsProcessing(false);
      }, 2000);
    } catch (err) {
      console.error("Payment registration failed:", err);
      alert("Registration failed. Please try again.");
      setStep(1);
      setIsProcessing(false);
    }
  };

  if (isLoading) return <div className="loading">Initializing secure checkout...</div>;

  return (
    <div className="registration-layout">
      <UserNavbar />
      
      <main className="registration-main">
        <header className="reg-header">
           <button onClick={() => navigate(-1)} className="back-link">
              <ArrowLeft size={20} />
              <span>Cancel Registration</span>
           </button>
        </header>

        <section className="checkout-container">
           {step < 3 && (
             <div className="checkout-grid">
                <div className="payment-column">
                   <div className="card-payment card shadow-lg">
                      <div className="card-header">
                        <h2>{step === 1 ? 'Order Information' : 'Secure Payment'}</h2>
                        <span className="step-count">Step {step} of 2</span>
                      </div>

                      {step === 1 ? (
                        <div className="form-info">
                          <div className="info-row">
                             <label>Registered Name</label>
                             <p>{localStorage.getItem('userName') || 'Current User'}</p>
                          </div>
                          <div className="info-row">
                             <label>Email Address</label>
                             <p>{localStorage.getItem('userEmail')}</p>
                          </div>
                          
                          <div className="security-note">
                             <Shield size={18} />
                             <p>This is a secure 256-bit SSL encrypted payment. Your data is protected.</p>
                          </div>

                          <button className="continue-btn" onClick={handlePayment}>
                             Continue to Payment
                          </button>
                        </div>
                      ) : (
                        <div className="payment-processing">
                           <div className="loading-spinner"></div>
                           <p>Processing your secure transaction...</p>
                        </div>
                      )}
                   </div>
                </div>

                <div className="order-summary-column">
                   <div className="order-card card shadow-lg">
                      <h3>Summary</h3>
                      <div className="event-mini-preview">
                         {event?.banner && <img src={event.banner} alt="event" />}
                         <h4>{event?.title}</h4>
                      </div>
                      
                      <div className="order-details">
                         <div className="order-row">
                            <span>Ticket Price</span>
                            <span>₹ {event?.price}</span>
                         </div>
                         <div className="order-row">
                            <span>Service Fee</span>
                            <span>₹ 0.00</span>
                         </div>
                         <div className="order-row total">
                            <span>Total Amount</span>
                            <span>₹ {event?.price}</span>
                         </div>
                      </div>

                      <div className="summary-footer">
                         <div className="event-meta-item">
                            <Calendar size={14} />
                            <span>{event?.date} at {event?.time}</span>
                         </div>
                         <div className="event-meta-item">
                            <MapPin size={14} />
                            <span>{event?.location}</span>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
           )}

           {step === 3 && (
             <div className="success-screen card shadow-2xl animate-fade-in">
                <div className="success-icon">
                   <CheckCircle2 size={80} />
                </div>
                <h1>Payment Successful!</h1>
                <p>Your ticket for <strong>{event?.title}</strong> has been confirmed.</p>
                <div className="success-actions">
                   <button onClick={() => navigate('/user-enrolled-events')} className="primary-btn">Enrolled Events</button>
                   <button onClick={() => navigate('/user-dashboard')} className="secondary-btn">Go to Dashboard</button>
                </div>
             </div>
           )}
        </section>
      </main>

      <style>{`
        .registration-layout { display: flex; min-height: 100vh; background: var(--app-bg); color: var(--app-text-main); transition: all 0.3s ease; }
        .registration-main { flex: 1; display: flex; flex-direction: column; background: var(--app-bg); }
        .reg-header { padding: 1.5rem 3rem; background: var(--app-card-bg); border-bottom: 1px solid var(--app-border); }
        .back-link { display: flex; align-items: center; gap: 0.8rem; background: none; border: none; color: var(--app-text-sub); cursor: pointer; font-size: 1rem; transition: color 0.3s; }
        .back-link:hover { color: var(--app-accent); }
        
        .checkout-container { padding: 3rem; max-width: 1200px; margin: 0 auto; width: 100%; }
        .checkout-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 3rem; align-items: start; }
        
        .card { background: var(--app-card-bg); border-radius: 20px; border: 1px solid var(--app-border); box-shadow: 0 10px 40px rgba(0,0,0,0.05); transition: all 0.3s ease; }
        .card-payment { padding: 2.5rem; }
        .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2.5rem; }
        .card-header h2 { margin: 0; font-size: 1.5rem; color: var(--app-text-main); }
        .step-count { background: rgba(59, 130, 246, 0.1); color: #3b82f6; padding: 0.3rem 0.8rem; border-radius: 30px; font-size: 0.8rem; font-weight: 700; }
        
        .form-info { display: flex; flex-direction: column; gap: 2rem; }
        .info-row label { display: block; color: var(--app-text-sub); font-size: 0.9rem; margin-bottom: 0.5rem; }
        .info-row p { font-size: 1.1rem; font-weight: 600; margin: 0; color: var(--app-text-main); }
        
        .security-note { padding: 1rem; background: rgba(16, 185, 129, 0.05); border: 1px solid rgba(16, 185, 129, 0.1); border-radius: 12px; display: flex; gap: 1rem; color: var(--app-accent); align-items: center; }
        .security-note p { margin: 0; font-size: 0.85rem; }
        
        .continue-btn { margin-top: 1rem; width: 100%; padding: 1.2rem; background: var(--app-accent); border: none; border-radius: 15px; color: white; font-weight: 700; font-size: 1.1rem; cursor: pointer; transition: all 0.3s; box-shadow: 0 10px 20px rgba(16, 185, 129, 0.2); }
        .continue-btn:hover { filter: brightness(1.1); transform: translateY(-2px); }
        
        .order-card { padding: 2rem; }
        .order-card h3 { margin: 0 0 1.5rem 0; font-size: 1.2rem; color: var(--app-text-main); }
        .event-mini-preview { display: flex; gap: 1rem; align-items: center; margin-bottom: 2rem; background: var(--app-bg); padding: 0.8rem; border-radius: 15px; border: 1px solid var(--app-border); }
        .event-mini-preview img { width: 60px; height: 60px; border-radius: 10px; object-fit: cover; }
        .event-mini-preview h4 { margin: 0; font-size: 0.95rem; color: var(--app-text-main); }
        
        .order-details { display: flex; flex-direction: column; gap: 1.2rem; margin-bottom: 2rem; }
        .order-row { display: flex; justify-content: space-between; color: var(--app-text-sub); font-size: 0.95rem; }
        .order-row.total { padding-top: 1.2rem; border-top: 1px solid var(--app-border); color: var(--app-text-main); font-weight: 800; font-size: 1.3rem; }
        
        .summary-footer { display: flex; flex-direction: column; gap: 0.8rem; color: var(--app-text-sub); font-size: 0.85rem; }
        .event-meta-item { display: flex; align-items: center; gap: 0.6rem; }
        
        .payment-processing { text-align: center; padding: 4rem 0; }
        .loading-spinner { width: 50px; height: 50px; border: 4px solid rgba(16, 185, 129, 0.1); border-top-color: var(--app-accent); border-radius: 50%; margin: 0 auto 2rem; animation: spin 1s infinite linear; }
        @keyframes spin { to { transform: rotate(360deg); } }
        
        .success-screen { text-align: center; padding: 5rem 3rem; max-width: 600px; margin: 4rem auto; }
        .success-icon { color: var(--app-accent); margin-bottom: 2rem; }
        .success-screen h1 { margin-bottom: 1rem; font-size: 2.2rem; color: var(--app-text-main); }
        .success-screen p { color: var(--app-text-sub); font-size: 1.1rem; margin-bottom: 3rem; }
        
        .success-actions { display: flex; gap: 1.5rem; justify-content: center; }
        .primary-btn { padding: 1rem 2rem; background: var(--app-accent); border: none; border-radius: 12px; color: white; font-weight: 700; cursor: pointer; transition: all 0.3s; }
        .secondary-btn { padding: 1rem 2rem; background: var(--app-bg); border: 1px solid var(--app-border); border-radius: 12px; color: var(--app-text-main); font-weight: 700; cursor: pointer; transition: all 0.3s; }
        .primary-btn:hover { filter: brightness(1.1); transform: translateY(-2px); }
        .secondary-btn:hover { border-color: var(--app-accent); background: rgba(16, 185, 129, 0.05); }
      `}</style>
    </div>
  );
};

export default UserPaidRegistration;
