import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Clock, ArrowLeft, Bookmark, Share2, Users, Receipt, Info, Download, X, FileText, ChevronRight } from 'lucide-react';
import UserNavbar from './user-navbar';
import { getEventById } from '../../services/eventService';
import { getUserRegistrations, getUserPaidRegistrations, unenrollFree, unenrollPaid } from '../../services/registrationService';

const UserEventView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrollmentId, setEnrollmentId] = useState(null);
  const [showExportModal, setShowExportModal] = useState(false);

  const checkEnrollmentStatus = async () => {
    try {
      const email = localStorage.getItem('userEmail');
      if (!email) return;

      const [freeRes, paidRes] = await Promise.all([
        getUserRegistrations(email),
        getUserPaidRegistrations(email)
      ]);

      const allEnrollments = [...(freeRes.data || []), ...(paidRes.data || [])];
      const match = allEnrollments.find(reg => reg.eventId === id);
      
      if (match) {
        setIsEnrolled(true);
        setEnrollmentId(match.id || match._id);
      } else {
        setIsEnrolled(false);
        setEnrollmentId(null);
      }
    } catch (err) {
      console.error("Error checking enrollment:", err);
    }
  };

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await getEventById(id);
        if (res.data) {
          setEvent(res.data);
          await checkEnrollmentStatus();
        }
      } catch (err) {
        console.error("Failed to fetch event details:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const handleUnenroll = async () => {
    if (!window.confirm("Are you sure you want to unenroll from this event?")) return;
    
    try {
      if (event.eventType === 'Paid') {
        await unenrollPaid(enrollmentId);
      } else {
        await unenrollFree(enrollmentId);
      }
      setIsEnrolled(false);
      setEnrollmentId(null);
      alert("Successfully unenrolled!");
    } catch (err) {
      console.error("Unenrollment failed:", err);
      alert("Failed to unenroll. Please try again.");
    }
  };

  const handleExport = () => {
    if (!event) return;
    const content = `
Event Details
-------------
Title: ${event.title}
Type: ${event.eventType}
Date: ${event.date}
Time: ${event.time}
Location: ${event.location}
Capacity: ${event.capacity}
Price: ${event.eventType === 'Paid' ? '₹' + event.price : 'Free'}

Description:
${event.description}
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = event.title.replace(/\s+/g, '_').toLowerCase() + '_details.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setShowExportModal(false);
  };

  const handleExportWord = () => {
    if (!event) return;
    
    const content = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Event Details</title></head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h1 style="color: #1e293b;">${event.title}</h1>
        <p><strong>Type:</strong> ${event.eventType}</p>
        <p><strong>Date:</strong> ${event.date}</p>
        <p><strong>Time:</strong> ${event.time}</p>
        <p><strong>Location:</strong> ${event.location}</p>
        <p><strong>Capacity:</strong> ${event.capacity}</p>
        <p><strong>Price:</strong> ${event.eventType === 'Paid' ? '₹' + event.price : 'Free'}</p>
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;"/>
        <h2 style="color: #1e293b;">Description</h2>
        <p style="white-space: pre-wrap;">${event.description}</p>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', content], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = event.title.replace(/\s+/g, '_').toLowerCase() + '_details.doc';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setShowExportModal(false);
  };

  if (isLoading) {
    return (
      <div className="dashboard-layout">
        <UserNavbar />
        <div className="loading-container">
          <div className="shimmer" style={{ width: '100%', height: '400px', borderRadius: '30px' }}></div>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="dashboard-layout">
        <UserNavbar />
        <div className="error-container">
          <h2>Event not found</h2>
          <button onClick={() => navigate('/user-event-details')}>Back to Events</button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <UserNavbar />
      <main className="main-content">
        <header className="view-header">
           <button onClick={() => navigate(-1)} className="back-btn">
              <ArrowLeft size={20} />
              <span>Back</span>
           </button>
           <div className="header-actions">
              <button className="icon-btn"><Bookmark size={20} /></button>
              <button className="icon-btn"><Share2 size={20} /></button>
           </div>
        </header>

        <section className="event-content">
           <div className="hero-banner">
              {event.banner ? (
                <img src={event.banner} alt={event.title} />
              ) : (
                <div className="banner-placeholder">
                   <Calendar size={80} />
                </div>
              )}
              <div className="banner-overlay"></div>
           </div>

           <div className="details-grid">
              <div className="left-column">
                 <div className="title-section">
                    <span className="category-tag">{event.eventType}</span>
                    <h1>{event.title}</h1>
                    <div className="primary-meta">
                       <div className="meta-item"><Calendar size={20} /> <span>{event.date}</span></div>
                       <div className="meta-item"><Clock size={20} /> <span>{event.time}</span></div>
                       <div className="meta-item"><MapPin size={20} /> <span>{event.location}</span></div>
                    </div>
                 </div>

                 <div className="info-section">
                    <h3><Info size={22} /> About this event</h3>
                    <p>{event.description}</p>
                 </div>

                 <div className="venue-card">
                    <div className="venue-info">
                       <h4>Location</h4>
                       <p>{event.location}</p>
                    </div>
                    <div className="mini-map">
                        <MapPin size={30} opacity={0.3} />
                    </div>
                 </div>
              </div>

              <div className="right-column">
                 <div className="ticket-card">
                    <div className="price-tag">
                       <span className="label">Admission</span>
                       <span className="amount">{event.eventType === 'Paid' ? `₹${event.price}` : 'Free'}</span>
                    </div>

                    <div className="event-stats">
                       <div className="stat">
                          <Users size={18} />
                          <span>{event.capacity} Capacity</span>
                       </div>
                       <div className="stat">
                          <Receipt size={18} />
                          <span>E-Ticket</span>
                       </div>
                    </div>

                    {isEnrolled ? (
                      <button className="unenroll-btn" onClick={handleUnenroll}>
                        Unenroll from Event
                      </button>
                    ) : (
                      <button 
                         className="enroll-btn" 
                         onClick={() => {
                            if (event.eventType === 'Paid') {
                               navigate(`/user-paid-register/${event.id || event._id}`);
                            } else {
                               navigate(`/user-free-register/${event.id || event._id}`);
                            }
                         }}
                      >
                         Register Now
                      </button>
                    )}
                    
                    <p className="guarantee">Secure Checkout & Instant Confirmation</p>
                 </div>

                 <div className="organizer-card">
                    <h4>Organizer</h4>
                    <div className="org-profile">
                       <div className="org-avatar">A</div>
                       <div>
                          <h5>Admin Team</h5>
                          <p>Verified Organizer</p>
                       </div>
                    </div>
                 </div>

                 <div className="export-card">
                    <button className="export-btn" onClick={() => setShowExportModal(true)}>
                       <Download size={18} />
                       <span>Export Event Details</span>
                    </button>
                 </div>
              </div>
           </div>
        </section>

        {showExportModal && (
          <div className="modal-overlay" onClick={() => setShowExportModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div className="modal-title">
                  <h3>Export Options</h3>
                  <p>Choose your preferred format for the event details.</p>
                </div>
                <button className="close-btn" onClick={() => setShowExportModal(false)}>
                  <X size={20} />
                </button>
              </div>

              <div className="modal-body">
                <div className="export-option-card" onClick={handleExportWord} style={{ marginBottom: '1rem' }}>
                  <div className="option-icon" style={{ background: 'rgba(59, 130, 246, 0.1)' }}>
                    <FileText size={24} color="#3b82f6" />
                  </div>
                  <div className="option-details">
                    <h4>Word Document (DOCX)</h4>
                    <p>Edit and format the event details as needed.</p>
                  </div>
                  <ChevronRight size={20} className="option-arrow" />
                </div>

                <div className="export-option-card" onClick={handleExport}>
                  <div className="option-icon" style={{ background: 'rgba(107, 114, 128, 0.1)' }}>
                    <FileText size={24} color="#6b7280" />
                  </div>
                  <div className="option-details">
                    <h4>Text Document (TXT)</h4>
                    <p>Download event details in a plain text format.</p>
                  </div>
                  <ChevronRight size={20} className="option-arrow" />
                </div>
              </div>

              <div className="modal-footer">
                <button className="cancel-btn" onClick={() => setShowExportModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </main>

      <style>{`
        .dashboard-layout {
          display: flex;
          min-height: 100vh;
          width: 100vw;
          background: var(--app-bg);
          transition: all 0.3s ease;
        }

        .main-content {
          flex-grow: 1;
          height: 100vh;
          overflow-y: auto;
          background: var(--app-bg);
          color: var(--app-text-main);
        }

        .view-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 4rem;
          position: sticky;
          top: 0;
          z-index: 100;
          background: var(--app-card-bg);
          border-bottom: 1px solid var(--app-border);
          transition: all 0.3s ease;
        }

        .back-btn {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          background: var(--app-bg);
          border: 1px solid var(--app-border);
          color: var(--app-text-main);
          padding: 0.6rem 1.2rem;
          border-radius: 12px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s;
        }

        .back-btn:hover { border-color: var(--app-accent); background: rgba(16, 185, 129, 0.05); }

        .header-actions { display: flex; gap: 1rem; }
        .icon-btn {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: var(--app-bg);
          border: 1px solid var(--app-border);
          color: var(--app-text-sub);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s;
        }
        .icon-btn:hover { border-color: var(--app-accent); color: var(--app-accent); }

        .event-content { padding: 3rem 4rem 4rem 4rem; }

        .hero-banner {
          width: 100%;
          height: 450px;
          border-radius: 30px;
          overflow: hidden;
          position: relative;
          margin-bottom: 3rem;
          box-shadow: 0 20px 50px rgba(0,0,0,0.1);
          border: 1px solid var(--app-border);
        }

        .hero-banner img { width: 100%; height: 100%; object-fit: cover; }
        .banner-placeholder {
          width: 100%;
          height: 100%;
          background: var(--app-card-bg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--app-text-sub);
          opacity: 0.2;
        }

        .banner-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 50%;
          background: linear-gradient(to top, var(--app-bg), transparent);
        }

        .details-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 4rem;
        }

        .category-tag {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: var(--app-accent);
          color: white;
          border-radius: 10px;
          font-weight: 700;
          font-size: 0.8rem;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
        }

        .title-section h1 {
          font-size: 3.5rem;
          margin: 0 0 2rem 0;
          line-height: 1.1;
          color: var(--app-text-main);
        }

        .primary-meta {
          display: flex;
          gap: 3rem;
          margin-bottom: 4rem;
          color: var(--app-text-sub);
        }

        .meta-item { display: flex; align-items: center; gap: 1rem; font-size: 1.1rem; }
        .meta-item svg { color: var(--app-accent); }

        .info-section { margin-bottom: 4rem; }
        .info-section h3 {
          font-size: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.8rem;
          margin-bottom: 1.5rem;
          color: var(--app-text-main);
        }
        .info-section p {
          color: var(--app-text-sub);
          line-height: 1.8;
          font-size: 1.1rem;
          white-space: pre-wrap;
        }

        .venue-card {
          background: var(--app-card-bg);
          border: 1px solid var(--app-border);
          border-radius: 24px;
          padding: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.3s ease;
        }

        .venue-info h4 { margin: 0 0 0.5rem 0; color: var(--app-text-sub); }
        .venue-info p { margin: 0; font-size: 1.2rem; font-weight: 600; color: var(--app-text-main); }

        .mini-map {
          width: 100px;
          height: 100px;
          background: var(--app-bg);
          border: 1px solid var(--app-border);
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--app-text-sub);
          opacity: 0.3;
        }

        .ticket-card {
          background: var(--app-card-bg);
          border: 1px solid var(--app-border);
          padding: 2.5rem;
          border-radius: 30px;
          position: sticky;
          top: 100px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.05);
          transition: all 0.3s ease;
        }

        .price-tag { margin-bottom: 2rem; }
        .price-tag .label { display: block; color: var(--app-text-sub); font-size: 0.9rem; margin-bottom: 0.5rem; }
        .price-tag .amount { font-size: 2.5rem; font-weight: 800; color: var(--app-accent); }

        .event-stats {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          margin-bottom: 2.5rem;
        }

        .stat { display: flex; align-items: center; gap: 1rem; color: var(--app-text-sub); }

        .enroll-btn {
          width: 100%;
          padding: 1.2rem;
          background: var(--app-accent);
          color: white;
          border: none;
          border-radius: 15px;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 10px 20px rgba(16, 185, 129, 0.2);
        }

        .enroll-btn:hover { filter: brightness(1.1); transform: translateY(-2px); }

        .unenroll-btn {
          width: 100%;
          padding: 1.2rem;
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: 15px;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
        }

        .unenroll-btn:hover {
          background: #ef4444;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(239, 68, 68, 0.2);
        }

        .guarantee { text-align: center; color: var(--app-text-sub); font-size: 0.8rem; margin-top: 1.5rem; opacity: 0.7; }

        .organizer-card {
          margin-top: 2rem;
          background: var(--app-card-bg);
          border: 1px solid var(--app-border);
          padding: 1.5rem;
          border-radius: 20px;
          transition: all 0.3s ease;
        }

        .organizer-card h4 { margin: 0 0 1.2rem 0; color: var(--app-text-sub); font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; }
        .org-profile { display: flex; align-items: center; gap: 1rem; }
        .org-avatar {
          width: 45px;
          height: 45px;
          background: var(--app-accent);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          color: white;
        }
        .org-profile h5 { margin: 0; font-size: 1rem; color: var(--app-text-main); }
        .org-profile p { margin: 0; font-size: 0.8rem; color: var(--app-text-sub); }

        .export-card {
          margin-top: 1.5rem;
        }

        .export-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.8rem;
          padding: 1rem;
          background: var(--app-bg);
          border: 1px dashed var(--app-border);
          border-radius: 15px;
          color: var(--app-text-main);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .export-btn:hover {
          border-color: var(--app-accent);
          color: var(--app-accent);
          background: rgba(16, 185, 129, 0.05);
        }

        .modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          backdrop-filter: blur(4px);
        }

        .modal-content {
          background: var(--app-card-bg);
          border-radius: 20px;
          width: 90%;
          max-width: 550px;
          padding: 2.5rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          border: 1px solid var(--app-border);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 2rem;
        }

        .modal-title h3 {
          margin: 0 0 0.5rem 0;
          font-size: 1.5rem;
          color: var(--app-text-main);
        }

        .modal-title p {
          margin: 0;
          color: var(--app-text-sub);
          font-size: 0.95rem;
        }

        .close-btn {
          background: none;
          border: none;
          color: var(--app-text-sub);
          cursor: pointer;
          padding: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: background-color 0.2s;
        }

        .close-btn:hover {
          background: var(--app-bg);
          color: var(--app-text-main);
        }

        .export-option-card {
          display: flex;
          align-items: center;
          padding: 1.5rem;
          border: 1px solid var(--app-border);
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
          background: var(--app-bg);
        }

        .export-option-card:hover {
          border-color: #3b82f6;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.1);
          transform: translateY(-2px);
        }

        .option-icon {
          width: 48px;
          height: 48px;
          background: rgba(59, 130, 246, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 1.5rem;
          flex-shrink: 0;
        }

        .option-details {
          flex-grow: 1;
        }

        .option-details h4 {
          margin: 0 0 0.25rem 0;
          font-size: 1.1rem;
          color: var(--app-text-main);
        }

        .option-details p {
          margin: 0;
          font-size: 0.9rem;
          color: var(--app-text-sub);
        }

        .option-arrow {
          color: var(--app-text-sub);
          opacity: 0.5;
          transition: transform 0.2s;
        }

        .export-option-card:hover .option-arrow {
          transform: translateX(4px);
          opacity: 1;
          color: #3b82f6;
        }

        .modal-footer {
          margin-top: 2rem;
          display: flex;
          justify-content: flex-end;
        }

        .cancel-btn {
          padding: 0.75rem 1.5rem;
          background: var(--app-bg);
          border: 1px solid var(--app-border);
          color: var(--app-text-main);
          border-radius: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cancel-btn:hover {
          background: var(--app-border);
        }

        .loading-container { padding: 4rem; flex-grow: 1; }
        .shimmer { background: linear-gradient(90deg, var(--app-card-bg) 25%, var(--app-border) 50%, var(--app-card-bg) 75%); background-size: 200% 100%; animation: shimmer 2s infinite; }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
      `}</style>
    </div>
  );
};

export default UserEventView;
