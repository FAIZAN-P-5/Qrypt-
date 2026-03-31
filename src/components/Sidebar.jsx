import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { QrCode, LayoutDashboard, History, Settings, LogOut, User, ChevronRight, Mail, Flag, X, AlertCircle, CheckCircle2 } from 'lucide-react';

function Sidebar({ historyCount, theme, toggleTheme, userName, onSignOut }) {
  const initials = userName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'FP';
  const [showPopup, setShowPopup] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportDesc, setReportDesc] = useState('');
  const [reportCat, setReportCat] = useState('Technical');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  const popupRef = useRef(null);
  const navigate = useNavigate();

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setShowPopup(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const goToSettings = () => {
    setShowPopup(false);
    navigate('/settings');
  };

  const handleSignOut = () => {
    setShowPopup(false);
    onSignOut();
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    if (!reportDesc.trim()) return;
    setIsSubmitting(true);
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setShowReportModal(false);
        setReportDesc('');
      }, 2000);
    }, 1200);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo-wrap">
          <QrCode className="brand-logo" size={24} />
        </div>
        <div>
          <h1 className="brand-name">Qrypt</h1>
          <p className="brand-sub">Enterprise Hub</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-group">
          <p className="nav-label">Main Applications</p>
          <NavLink to="/" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={20} />
            <span>Generator Wizard</span>
          </NavLink>
          <NavLink to="/history" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <History size={20} />
            <span>Generate History</span>
            {historyCount > 0 && <span className="badge">{historyCount}</span>}
          </NavLink>
        </div>

        <div className="nav-group" style={{ marginTop: '2.5rem' }}>
          <p className="nav-label">System</p>
          <NavLink to="/settings" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
             <Settings size={20} strokeWidth={2} />
             <span>Settings</span>
          </NavLink>
          <button 
            onClick={() => setShowReportModal(true)} 
            className="nav-item" 
            style={{ 
              background: 'transparent', 
              border: 'none', 
              width: '100%', 
              cursor: 'pointer', 
              fontFamily: 'inherit', 
              textAlign: 'left',
              color: 'var(--sidebar-text)',
              padding: '0.6rem 0.75rem'
            }}
          >
             <Flag size={20} strokeWidth={2} />
             <span>Report a Problem</span>
          </button>
          <button 
            onClick={() => setShowContactModal(true)} 
            className="nav-item" 
            style={{ 
              background: 'transparent', 
              border: 'none', 
              width: '100%', 
              cursor: 'pointer', 
              fontFamily: 'inherit', 
              textAlign: 'left',
              color: 'var(--sidebar-text)',
              padding: '0.6rem 0.75rem'
            }}
          >
             <Mail size={20} strokeWidth={2} />
             <span>Contact Support</span>
          </button>
        </div>
      </nav>

      {/* Profile footer */}
      <div className="sidebar-footer" style={{ position: 'relative' }} ref={popupRef}>
        <div
          className="user-profile"
          onClick={() => setShowPopup(p => !p)}
          style={{ cursor: 'pointer', userSelect: 'none', transition: 'background 0.2s' }}
        >
          <div className="avatar" style={{ flexShrink: 0 }}>{initials}</div>
          <div className="user-info" style={{ minWidth: 0, flex: 1 }}>
            <p className="user-name" style={{ 
              overflow: 'hidden', 
              textOverflow: 'ellipsis', 
              whiteSpace: 'nowrap',
              margin: 0
            }}>{userName}</p>
            <p className="user-role" style={{ margin: 0 }}>Administrator</p>
          </div>
        </div>

        {/* Popup */}
        {showPopup && (
          <div style={{
            position: 'absolute',
            bottom: 'calc(100% + 12px)',
            left: '8px',
            width: '210px',
            background: 'var(--panel-bg)',
            border: '1px solid var(--border-color)',
            borderRadius: '14px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
            overflow: 'hidden',
            animation: 'popupSlide 0.2s cubic-bezier(0, 0, 0.2, 1)',
            zIndex: 100,
            padding: '4px',
          }}>
            {/* Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <button
                onClick={goToSettings}
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '0.65rem 0.85rem', border: 'none', background: 'transparent', color: 'var(--text-main)', borderRadius: '10px', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.875rem', fontWeight: '500', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <User size={16} strokeWidth={2.5} />
                <span>View Profile</span>
              </button>
              <div style={{ height: '1px', background: 'var(--border-color)', margin: '4px' }} />
              <button
                onClick={handleSignOut}
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '0.65rem 0.85rem', border: 'none', background: 'transparent', color: '#F87171', borderRadius: '10px', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.875rem', fontWeight: '500', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(248,113,113,0.1)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <LogOut size={16} strokeWidth={2.5} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div style={{
          position: 'fixed', inset: 0, 
          background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 9999, animation: 'fadeIn 0.2s ease-out'
        }}>
          <div style={{
            background: 'var(--panel-bg)', width: '100%', maxWidth: '440px',
            borderRadius: '20px', border: '1px solid var(--border-color)',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
            overflow: 'hidden', animation: 'scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}>
            {/* Modal Header */}
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(239,68,68,0.1)', color: '#EF4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <AlertCircle size={18} />
                </div>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)' }}>Raise a Problem</h3>
              </div>
              <button onClick={() => setShowReportModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px', borderRadius: '6px', transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '1.5rem' }}>
              {showSuccess ? (
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(34,197,94,0.1)', color: '#22C55E', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '1.2rem', color: 'var(--text-main)' }}>Report Submitted!</h4>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Our team has been notified and will look into it.</p>
                </div>
              ) : (
                <form onSubmit={handleReportSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Problem Category</label>
                    <select 
                      value={reportCat} 
                      onChange={e => setReportCat(e.target.value)}
                      style={{ 
                        width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)', 
                        background: 'rgba(255,255,255,0.02)', color: 'var(--text-main)', outline: 'none', fontSize: '0.9rem' 
                      }}
                    >
                      <option value="Technical">Technical Issue</option>
                      <option value="UI/UX">Design / Interface</option>
                      <option value="QR Logic">QR Generation Error</option>
                      <option value="Account">Account Management</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Description</label>
                    <textarea 
                      required
                      placeholder="Describe the issue in detail..."
                      value={reportDesc}
                      onChange={e => setReportDesc(e.target.value)}
                      style={{ 
                        width: '100%', minHeight: '120px', padding: '0.85rem', borderRadius: '12px', border: '1px solid var(--border-color)', 
                        background: 'rgba(255,255,255,0.02)', color: 'var(--text-main)', outline: 'none', fontSize: '0.9rem', resize: 'vertical', fontFamily: 'inherit' 
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '10px', marginTop: '0.5rem' }}>
                    <button type="button" onClick={() => setShowReportModal(false)} style={{ flex: 1, padding: '0.8rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', color: 'var(--text-main)', border: '1px solid var(--border-color)', fontWeight: '600', cursor: 'pointer' }}>
                      Cancel
                    </button>
                    <button type="submit" disabled={isSubmitting} style={{ flex: 2, padding: '0.8rem', borderRadius: '12px', background: '#EF4444', color: 'white', border: 'none', fontWeight: '700', cursor: isSubmitting ? 'not-allowed' : 'pointer', opacity: isSubmitting ? 0.7 : 1 }}>
                      {isSubmitting ? 'Submitting...' : 'Raise Problem'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal */}
      {showContactModal && (
        <div style={{
          position: 'fixed', inset: 0, 
          background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 9999, animation: 'fadeIn 0.2s ease-out'
        }}>
          <div style={{
            background: 'var(--panel-bg)', width: '100%', maxWidth: '400px',
            borderRadius: '24px', border: '1px solid var(--border-color)',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
            overflow: 'hidden', animation: 'scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}>
            {/* Modal Header */}
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)' }}>Developer Information</h3>
              <button onClick={() => setShowContactModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px', borderRadius: '6px' }}>
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '2rem 1.5rem', textAlign: 'center' }}>
               <div style={{ 
                 width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #2563EB, #7C3AED)', 
                 color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: '800', margin: '0 auto 1.5rem' 
               }}>
                 FP
               </div>
               <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.25rem' }}>Faizan P</h2>
               <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Full Stack Developer & Designer</p>
               
               <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <a href="mailto:support@qrypt.app" style={{ 
                    display: 'flex', alignItems: 'center', gap: '12px', padding: '0.85rem 1rem', background: 'rgba(255,255,255,0.03)', 
                    border: '1px solid var(--border-color)', borderRadius: '14px', color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500', transition: 'all 0.2s'
                  }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}>
                    <Mail size={18} color="#2563EB" />
                    <span>support@qrypt.app</span>
                  </a>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <a href="https://github.com/faizanp" target="_blank" rel="noopener noreferrer" style={{ 
                      flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '0.85rem', background: 'rgba(255,255,255,0.03)', 
                      border: '1px solid var(--border-color)', borderRadius: '14px', color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500'
                    }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}>
                      <span>GitHub</span>
                    </a>
                    <a href="https://linkedin.com/in/faizanp" target="_blank" rel="noopener noreferrer" style={{ 
                      flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '0.85rem', background: 'rgba(255,255,255,0.05)', 
                      border: '1px solid var(--border-color)', borderRadius: '14px', color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500'
                    }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}>
                      <span>LinkedIn</span>
                    </a>
                  </div>
               </div>

               <p style={{ marginTop: '2rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                 Qrypt v1.0.4 • Built with ❤️ in React
               </p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes popupSlide {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleUp { 
          from { opacity: 0; transform: scale(0.95); } 
          to { opacity: 1; transform: scale(1); } 
        }
      `}</style>
    </aside>
  );
}

export default Sidebar;
