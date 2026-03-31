import React, { useState, useRef } from 'react';
import { User, LayoutTemplate, Bell, Palette, Save, Camera, CheckCircle2, ChevronRight } from 'lucide-react';

const Settings = ({ userName, setUserName, theme, toggleTheme }) => {
  const [nameInput, setNameInput] = useState(userName);
  const [emailInput, setEmailInput] = useState('admin@qrypt.app');
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [exportFormat, setExportFormat] = useState('High-Resolution PNG');
  const [errorLevel, setErrorLevel] = useState('H - High (30% Data Recovery)');
  const [autoSave, setAutoSave] = useState(true);
  const [photoUrl, setPhotoUrl] = useState(null);
  const fileInputRef = useRef(null);
  // Password change
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [pwdMsg, setPwdMsg] = useState({ text: '', type: '' });
  const [showPwds, setShowPwds] = useState(false);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setPhotoUrl(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => fileInputRef.current?.click();

  const handleChangePassword = () => {
    if (!currentPwd) { setPwdMsg({ text: 'Enter your current password.', type: 'error' }); return; }
    if (newPwd.length < 6) { setPwdMsg({ text: 'New password must be at least 6 characters.', type: 'error' }); return; }
    if (newPwd !== confirmPwd) { setPwdMsg({ text: 'Passwords do not match.', type: 'error' }); return; }
    setPwdMsg({ text: 'Password updated successfully!', type: 'success' });
    setCurrentPwd(''); setNewPwd(''); setConfirmPwd('');
    setTimeout(() => setPwdMsg({ text: '', type: '' }), 3000);
  };

  const initials = nameInput.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'FP';

  const handleSave = () => {
    setUserName(nameInput);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'workspace', label: 'Workspace', icon: LayoutTemplate },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="page-container" style={{ maxWidth: '900px', animation: 'fadeIn 0.3s ease-out' }}>
      {/* Header */}
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 className="page-title" style={{ fontSize: '2rem', marginBottom: '0.4rem' }}>Settings</h1>
        <p className="page-subtitle">Manage your account preferences and platform configuration.</p>
      </header>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        {/* Sidebar Tabs */}
        <div style={{ width: '220px', flexShrink: 0 }}>
          <div className="card" style={{ padding: '0.5rem' }}>
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                    padding: '0.75rem 1rem', borderRadius: '10px', border: 'none',
                    background: isActive ? 'var(--accent)' : 'transparent',
                    color: isActive ? '#fff' : 'var(--text-muted)',
                    fontWeight: isActive ? '600' : '500',
                    fontSize: '0.9rem', fontFamily: 'inherit',
                    cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left',
                    marginBottom: '2px',
                  }}
                >
                  <Icon size={18} />
                  {tab.label}
                  {isActive && <ChevronRight size={16} style={{ marginLeft: 'auto' }} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1 }}>

          {/* ── Profile Tab ── */}
          {activeTab === 'profile' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', animation: 'fadeIn 0.25s ease-out' }}>
              {/* Avatar card */}
              <div className="card" style={{ padding: '2rem' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '1.5rem' }}>Profile Photo</h2>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: 'none' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <div style={{ position: 'relative', cursor: 'pointer' }} onClick={triggerFileInput}>
                    {photoUrl ? (
                      <img src={photoUrl} alt="Profile" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', boxShadow: '0 8px 24px rgba(37,99,235,0.3)' }} />
                    ) : (
                      <div style={{
                        width: '80px', height: '80px', borderRadius: '50%',
                        background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1.6rem', fontWeight: '800', color: '#fff',
                        boxShadow: '0 8px 24px rgba(37,99,235,0.3)',
                      }}>
                        {initials}
                      </div>
                    )}
                    <div style={{
                      position: 'absolute', bottom: 0, right: 0,
                      width: '26px', height: '26px', borderRadius: '50%',
                      background: 'var(--accent)', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', border: '2px solid var(--card-bg)',
                      color: '#fff',
                    }}>
                      <Camera size={12} />
                    </div>
                  </div>
                  <div>
                    <p style={{ fontWeight: '600', color: 'var(--text-main)', fontSize: '1rem', marginBottom: '2px' }}>{nameInput || 'Your Name'}</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '10px' }}>Administrator</p>
                    <button onClick={triggerFileInput} style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-muted)', padding: '6px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' }}>
                      Change Photo
                    </button>
                    {photoUrl && (
                      <button onClick={() => setPhotoUrl(null)} style={{ background: 'transparent', border: '1px solid rgba(239,68,68,0.3)', color: '#EF4444', padding: '6px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit', marginLeft: '8px' }}>
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Info card */}
              <div className="card" style={{ padding: '2rem' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '1.5rem' }}>Personal Information</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px' }}>Full Name</label>
                    <input
                      type="text" value={nameInput} onChange={e => setNameInput(e.target.value)}
                      className="input-field" style={{ width: '100%' }}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px' }}>Email Address</label>
                    <input
                      type="email" value={emailInput} onChange={e => setEmailInput(e.target.value)}
                      className="input-field" style={{ width: '100%' }}
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      onClick={handleSave}
                      className="btn primary"
                      style={{
                        display: 'flex', alignItems: 'center', gap: '8px',
                        background: saved ? '#10B981' : undefined,
                        transition: 'background 0.3s',
                      }}
                    >
                      {saved ? <CheckCircle2 size={17} /> : <Save size={17} />}
                      {saved ? 'Saved!' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Change Password card */}
              <div className="card" style={{ padding: '2rem' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '1.5rem' }}>Change Password</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px' }}>Current Password</label>
                    <input type={showPwds ? 'text' : 'password'} value={currentPwd} onChange={e => setCurrentPwd(e.target.value)} className="input-field" style={{ width: '100%' }} placeholder="Enter current password" />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px' }}>New Password</label>
                    <input type={showPwds ? 'text' : 'password'} value={newPwd} onChange={e => setNewPwd(e.target.value)} className="input-field" style={{ width: '100%' }} placeholder="Min. 6 characters" />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px' }}>Confirm New Password</label>
                    <input type={showPwds ? 'text' : 'password'} value={confirmPwd} onChange={e => setConfirmPwd(e.target.value)} className="input-field" style={{ width: '100%' }} placeholder="Re-enter new password" />
                  </div>
                  {pwdMsg.text && (
                    <div style={{ padding: '0.7rem 1rem', borderRadius: '10px', fontSize: '0.85rem', fontWeight: '500', background: pwdMsg.type === 'success' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', border: `1px solid ${pwdMsg.type === 'success' ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`, color: pwdMsg.type === 'success' ? '#10B981' : '#EF4444' }}>
                      {pwdMsg.text}
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '7px', color: 'var(--text-muted)', fontSize: '0.82rem', cursor: 'pointer' }}>
                      <input type="checkbox" checked={showPwds} onChange={e => setShowPwds(e.target.checked)} style={{ accentColor: 'var(--accent)' }} />
                      Show passwords
                    </label>
                    <button onClick={handleChangePassword} className="btn primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      Update Password
                    </button>
                  </div>
                </div>
              </div>

              {/* Danger zone */}
              <div className="card" style={{ padding: '2rem', border: '1px solid rgba(239,68,68,0.25)' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#EF4444', marginBottom: '0.5rem' }}>Danger Zone</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                  Permanently delete your account and all associated QR data. This action cannot be undone.
                </p>
                <button style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#EF4444', padding: '8px 18px', borderRadius: '10px', fontSize: '0.875rem', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' }}>
                  Delete Account
                </button>
              </div>
            </div>
          )}

          {/* ── Workspace Tab ── */}
          {activeTab === 'workspace' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', animation: 'fadeIn 0.25s ease-out' }}>
              <div className="card" style={{ padding: '2rem' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '1.5rem' }}>Export Settings</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px' }}>Default Export Format</label>
                    <select className="input-field" style={{ width: '100%' }} value={exportFormat} onChange={e => setExportFormat(e.target.value)}>
                      <option>High-Resolution PNG</option>
                      <option>Standard PNG (72 DPI)</option>
                      <option>JPEG (Compressed)</option>
                      <option>WebP (Modern Web)</option>
                      <option>Vector SVG</option>
                      <option>Print-ready PDF</option>
                      <option>EPS (Professional Print)</option>
                      <option>TIFF (Lossless)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px' }}>Error Correction Level</label>
                    <select className="input-field" style={{ width: '100%' }} value={errorLevel} onChange={e => setErrorLevel(e.target.value)}>
                      <option>L - Low (7% Data Recovery)</option>
                      <option>M - Medium (15% Data Recovery)</option>
                      <option>Q - Quartile (25% Data Recovery)</option>
                      <option>H - High (30% Data Recovery)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="card" style={{ padding: '2rem' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '1.5rem' }}>Automation</h2>
                {[
                  { label: 'Auto-save to Generate History', desc: 'Save every generated QR code to history automatically.', state: autoSave, set: setAutoSave },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div>
                      <p style={{ fontWeight: '600', color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: '2px' }}>{item.label}</p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{item.desc}</p>
                    </div>
                    <button
                      onClick={() => item.set(!item.state)}
                      style={{
                        width: '44px', height: '24px', borderRadius: '12px', border: 'none',
                        background: item.state ? 'var(--accent)' : 'var(--border-color)',
                        cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0,
                      }}
                    >
                      <div style={{
                        position: 'absolute', top: '2px',
                        left: item.state ? '22px' : '2px',
                        width: '20px', height: '20px', borderRadius: '50%',
                        background: '#fff', transition: 'left 0.2s',
                        boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
                      }} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Appearance Tab ── */}
          {activeTab === 'appearance' && (
            <div style={{ animation: 'fadeIn 0.25s ease-out' }}>
              <div className="card" style={{ padding: '2rem' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '1.5rem' }}>Theme</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  {[
                    { label: 'Light', value: 'light', bg: '#F8FAFC', border: '#E2E8F0', text: '#0F172A' },
                    { label: 'Dark', value: 'dark', bg: '#0F172A', border: '#1E293B', text: '#F8FAFC' },
                  ].map(t => (
                    <button
                      key={t.value}
                      onClick={() => { if (theme !== t.value) toggleTheme(); }}
                      style={{
                        flex: 1, padding: '1.25rem', borderRadius: '14px',
                        background: t.bg,
                        border: `2px solid ${theme === t.value ? 'var(--accent)' : t.border}`,
                        cursor: 'pointer', transition: 'all 0.2s',
                        boxShadow: theme === t.value ? '0 0 0 3px rgba(37,99,235,0.15)' : 'none',
                      }}
                    >
                      <div style={{ width: '100%', height: '40px', borderRadius: '8px', background: t.border, marginBottom: '10px' }} />
                      <p style={{ color: t.text, fontWeight: '700', fontSize: '0.9rem', margin: 0, textAlign: 'center' }}>{t.label}</p>
                      {theme === t.value && (
                        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '8px' }}>
                          <CheckCircle2 size={16} color="var(--accent)" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── Notifications Tab ── */}
          {activeTab === 'notifications' && (
            <div style={{ animation: 'fadeIn 0.25s ease-out' }}>
              <div className="card" style={{ padding: '2rem' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '1.5rem' }}>Notification Preferences</h2>
                {[
                  { label: 'QR Generation Alerts', desc: 'Notify when a QR code is successfully generated.' },
                  { label: 'History Milestones', desc: 'Alert when you reach generation milestones (10, 50, 100).' },
                  { label: 'Session Reminders', desc: 'Remind you of unsaved work before signing out.' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: i < 2 ? '1px solid var(--border-color)' : 'none' }}>
                    <div>
                      <p style={{ fontWeight: '600', color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: '2px' }}>{item.label}</p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{item.desc}</p>
                    </div>
                    <ToggleSwitch />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

function ToggleSwitch() {
  const [on, setOn] = useState(true);
  return (
    <button onClick={() => setOn(!on)} style={{ width: '44px', height: '24px', borderRadius: '12px', border: 'none', background: on ? 'var(--accent)' : 'var(--border-color)', cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: '2px', left: on ? '22px' : '2px', width: '20px', height: '20px', borderRadius: '50%', background: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
    </button>
  );
}

export default Settings;
