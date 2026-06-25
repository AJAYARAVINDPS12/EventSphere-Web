import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Users, Mail, Phone, Calendar, ArrowLeft, Download, Search, Filter, FileText, CheckCircle2, ChevronRight, X } from 'lucide-react';
import AdminNavbar from './admin-navbar';
import { getEventById } from '../../services/eventService';
import { getEventRegistrations, getEventPaidRegistrations } from '../../services/registrationService';
import { Document, Packer, Paragraph, Table, TableRow, TableCell, WidthType, AlignmentType, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';

const AdminRegistrationStatus = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [attendees, setAttendees] = useState([]); 
  const [searchTerm, setSearchTerm] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);

  useEffect(() => {
    const fetchEventData = async () => {
      try {
        const [eventRes, regRes, paidRegRes] = await Promise.all([
          getEventById(id),
          getEventRegistrations(id),
          getEventPaidRegistrations(id)
        ]);

        if (eventRes.data) {
          setEvent(eventRes.data);
        }

        const mergedAttendees = [
          ...(regRes.data || []).map(a => ({ ...a, status: 'Free' })),
          ...(paidRegRes.data || []).map(a => ({ ...a, status: 'Paid' }))
        ];
        
        setAttendees(mergedAttendees);
      } catch (err) {
        console.error("Error fetching event data:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEventData();
  }, [id]);

  const filteredAttendees = attendees.filter(a => 
    a.userName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.userEmail?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExportWord = async () => {
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({ text: `Registration Status: ${event?.title}`, heading: HeadingLevel.HEADING_1 }),
          new Paragraph({ text: `Total Registrations: ${attendees.length}` }),
          new Paragraph({ text: "" }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Participant")] }),
                  new TableCell({ children: [new Paragraph("Email")] }),
                  new TableCell({ children: [new Paragraph("Phone")] }),
                  new TableCell({ children: [new Paragraph("Reg. Date")] }),
                  new TableCell({ children: [new Paragraph("Status")] }),
                ]
              }),
              ...filteredAttendees.map(a => new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph(a.userName || "")] }),
                  new TableCell({ children: [new Paragraph(a.userEmail || "")] }),
                  new TableCell({ children: [new Paragraph(a.userPhone || "")] }),
                  new TableCell({ children: [new Paragraph(a.registrationDate?.split('T')[0] || "")] }),
                  new TableCell({ children: [new Paragraph(a.status || "")] }),
                ]
              }))
            ]
          })
        ]
      }]
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `${event?.title}_Registrations.docx`);
    setShowExportModal(false);
  };

  if (isLoading) {
    return (
      <div className="admin-layout">
        <AdminNavbar />
        <main className="admin-main">
          <div className="loading-state">Loading registration data...</div>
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
            <button onClick={() => navigate(-1)} className="back-nav-btn">
              <ArrowLeft size={20} />
            </button>
            <div className="header-title">
              <h1>Registration Status</h1>
              <span className="event-subtitle">{event?.title}</span>
            </div>
          </div>
          <div className="header-actions">
            <button className="action-btn export-btn" onClick={() => setShowExportModal(true)}>
              <Download size={18} /> Export List
            </button>
          </div>
        </header>

        {showExportModal && (
          <div className="modal-overlay">
            <div className="export-modal card shadow-xl">
              <div className="modal-head">
                <div className="head-text">
                  <h3>Export Options</h3>
                  <p>Choose your preferred format for the participant list.</p>
                </div>
                <button className="close-btn" onClick={() => setShowExportModal(false)}><X size={20} /></button>
              </div>
              
              <div className="export-options-grid">
                <div className="export-option-card" onClick={handleExportWord}>
                  <div className="option-icon word"><FileText size={32} /></div>
                  <div className="option-info">
                    <h4>Word Document (DOCX)</h4>
                    <p>Edit and format the list as needed.</p>
                  </div>
                  <ChevronRight size={18} className="arrow" />
                </div>
              </div>

              <div className="modal-footer">
                <button className="cancel-button" onClick={() => setShowExportModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        <section className="registration-content">
          <div className="stats-row">
            <div className="stat-mini-card">
              <span className="mini-label">Total Registrations</span>
              <span className="mini-value">{attendees.length}</span>
            </div>
            <div className="stat-mini-card">
              <span className="mini-label">Remaining Capacity</span>
              <span className="mini-value">{(event?.capacity || 0) - attendees.length}</span>
            </div>
            <div className="stat-mini-card">
              <span className="mini-label">Revenue Generated</span>
              <span className="mini-value">₹ {attendees.filter(a => a.status === 'Paid').length * (event?.price || 0)}</span>
            </div>
          </div>

          <div className="list-controls card">
            <div className="search-bar">
              <Search size={18} />
              <input 
                type="text" 
                placeholder="Search by name or email..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="filter-pill active">All Participants</button>
          </div>

          <div className="attendee-table-card card">
            <table className="attendee-table">
              <thead>
                <tr>
                  <th>Participant</th>
                  <th>Contact Info</th>
                  <th>Reg. Date</th>
                  <th>Payment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAttendees.map(person => (
                  <tr key={person.id}>
                    <td>
                      <div className="p-info">
                        <div className="p-avatar">{person.userName?.charAt(0) || 'U'}</div>
                        <span className="p-name">{person.userName}</span>
                      </div>
                    </td>
                    <td>
                      <div className="contact-cell">
                        <span><Mail size={14} /> {person.userEmail}</span>
                        <span><Phone size={14} /> {person.userPhone}</span>
                      </div>
                    </td>
                    <td>{person.registrationDate?.split('T')[0]}</td>
                    <td>
                      <span className={`p-status ${person.status === 'Paid' ? 'paid' : 'free'}`}>
                        {person.status}
                      </span>
                    </td>
                    <td>
                      <button 
                        className="row-action-btn"
                        onClick={() => navigate(`/admin/user-profile/${person.userEmail}`)}
                      >
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredAttendees.length === 0 && (
              <div className="no-results">No participants found matching your search.</div>
            )}
          </div>
        </section>
      </main>

      <style>{`
        .admin-layout {
          display: flex;
          min-height: 100vh;
          background: var(--admin-bg-gradient);
          color: var(--admin-text-main);
          transition: background 0.3s, color 0.3s;
        }

        .admin-main {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 3rem;
          background: var(--admin-header-bg);
          border-bottom: 1px solid var(--admin-border);
          transition: background 0.3s, border-color 0.3s;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .back-nav-btn {
          background: var(--admin-bg);
          color: var(--admin-text-main);
          border: 1px solid var(--admin-border);
          padding: 0.6rem;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .back-nav-btn:hover {
          background: rgba(59, 130, 246, 0.05);
          color: var(--admin-accent);
          border-color: var(--admin-accent);
        }

        .header-title h1 {
          font-size: 1.5rem;
          margin: 0;
          color: var(--admin-text-main);
        }

        .event-subtitle {
          color: var(--admin-accent);
          font-size: 0.9rem;
          font-weight: 500;
        }

        .header-actions {
          display: flex;
          gap: 1rem;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.7rem 1.5rem;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          border: none;
        }

        .export-btn {
          background: #10b981;
          color: white;
        }

        .registration-content {
          padding: 2.5rem 3rem;
        }

        .stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-mini-card {
          background: var(--admin-card-bg);
          padding: 1.5rem;
          border-radius: 12px;
          border: 1px solid var(--admin-border);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          transition: background 0.3s, border-color 0.3s;
        }

        .mini-label {
          color: var(--admin-text-sub);
          font-size: 0.85rem;
          text-transform: uppercase;
        }

        .mini-value {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--admin-text-main);
        }

        .card {
          background: var(--admin-card-bg);
          border: 1px solid var(--admin-border);
          border-radius: 16px;
          margin-bottom: 2rem;
          transition: background 0.3s, border-color 0.3s;
        }

        .list-controls {
          padding: 1.2rem;
          display: flex;
          align-items: center;
          gap: 1.5rem;
          background: var(--admin-card-bg);
        }

        .search-bar {
          background: var(--admin-bg);
          border: 1px solid var(--admin-border);
          border-radius: 10px;
          padding: 0.6rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.8rem;
          flex: 1;
        }

        .search-bar input {
          background: transparent;
          border: none;
          color: var(--admin-text-main);
          width: 100%;
          outline: none;
        }

        .filter-pill {
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid var(--admin-border);
          color: var(--admin-text-sub);
          padding: 0.5rem 1.2rem;
          border-radius: 30px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.2s;
        }

        .filter-pill.active {
          background: var(--admin-accent);
          color: white;
          border-color: var(--admin-accent);
        }

        .attendee-table {
          width: 100%;
          border-collapse: collapse;
        }

        .attendee-table th {
          text-align: left;
          padding: 1.2rem 1.8rem;
          color: var(--admin-text-sub);
          font-size: 0.85rem;
          text-transform: uppercase;
          border-bottom: 2px solid var(--admin-border);
        }

        .attendee-table td {
          padding: 1.2rem 1.8rem;
          border-bottom: 1px solid var(--admin-border);
          color: var(--admin-text-main);
        }

        .p-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .p-avatar {
          width: 32px;
          height: 32px;
          background: var(--admin-accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 0.9rem;
          color: white;
        }

        .contact-cell {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          font-size: 0.9rem;
          color: var(--admin-text-sub);
        }

        .contact-cell span {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .p-status {
          padding: 0.3rem 0.8rem;
          border-radius: 30px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .p-status.paid {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }

        .p-status.free {
          background: rgba(59, 130, 246, 0.1);
          color: var(--admin-accent);
        }

        .row-action-btn {
          background: transparent;
          border: 1px solid var(--admin-accent);
          color: var(--admin-accent);
          padding: 0.4rem 1rem;
          border-radius: 8px;
          cursor: pointer;
          font-size: 0.85rem;
          transition: all 0.2s;
        }

        .row-action-btn:hover {
          background: var(--admin-accent);
          color: white;
        }

        .no-results {
          padding: 3rem;
          text-align: center;
          color: var(--admin-text-sub);
        }

        .modal-overlay {
          position: fixed; top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.8); backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          z-index: 1000;
        }
        .export-modal {
          width: 90%; max-width: 550px; background: var(--admin-card-bg); border: 1px solid var(--admin-border);
          padding: 2rem; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);
          border-radius: 16px;
        }
        .modal-head { display: flex; justify-content: space-between; margin-bottom: 2rem; }
        .head-text h3 { margin: 0; font-size: 1.4rem; color: var(--admin-text-main); }
        .head-text p { margin: 0.3rem 0 0 0; color: var(--admin-text-sub); font-size: 0.9rem; }
        .close-btn { background: none; border: none; color: var(--admin-text-sub); cursor: pointer; }
        .export-options-grid { display: flex; flex-direction: column; gap: 1rem; }
        .export-option-card {
           background: rgba(255,255,255,0.03); border: 1px solid var(--admin-border);
           padding: 1.2rem; border-radius: 16px; display: flex; align-items: center;
           gap: 1.5rem; cursor: pointer; transition: all 0.3s;
        }
        .export-option-card:hover { background: rgba(59, 130, 246, 0.06); transform: translateY(-2px); border-color: var(--admin-accent); }
        .option-icon { padding: 1rem; border-radius: 12px; }
        .option-icon.pdf { background: rgba(239, 68, 68, 0.1); color: #ef4444; }
        .option-icon.word { background: rgba(59, 130, 246, 0.1); color: var(--admin-accent); }
        .option-info { flex: 1; }
        .option-info h4 { margin: 0; font-size: 1rem; color: var(--admin-text-main); }
        .option-info p { margin: 0.2rem 0 0 0; font-size: 0.8rem; color: var(--admin-text-sub); }
        .arrow { color: var(--admin-border); }
        .modal-footer { margin-top: 2rem; display: flex; justify-content: flex-end; }
        .cancel-button { 
          background: transparent; border: 1px solid var(--admin-border); color: var(--admin-text-sub); 
          padding: 0.6rem 1.5rem; border-radius: 8px; cursor: pointer; font-size: 0.9rem;
          transition: all 0.2s;
        }
        .cancel-button:hover { background: rgba(239, 68, 68, 0.05); color: #ef4444; border-color: #ef4444; }
      `}</style>
    </div>
  );
};

export default AdminRegistrationStatus;
