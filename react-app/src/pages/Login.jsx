import React, { useState } from 'react';
import { QrCode, Eye, EyeOff, Zap, UserPlus } from 'lucide-react';

const inputStyle = {
  width: '100%', boxSizing: 'border-box',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
  padding: '0.85rem 1rem',
  color: '#F8FAFC',
  fontSize: '0.95rem',
  outline: 'none',
  fontFamily: 'inherit',
  transition: 'border-color 0.2s',
};

function Login({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup' | 'forgot'

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirm, setSignupConfirm] = useState('');
  const [showSignupPass, setShowSignupPass] = useState(false);

  const [forgotEmail, setForgotEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const switchMode = (m) => { setMode(m); setError(''); };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(email); }, 900);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError('');
    if (!signupName.trim()) { setError('Please enter your full name.'); return; }
    if (!signupEmail) { setError('Please enter your email.'); return; }
    if (signupPassword.length < 6) { setError('Password must be at least 6 characters.'); return; }
    if (signupPassword !== signupConfirm) { setError('Passwords do not match.'); return; }
    setLoading(true);
    setTimeout(() => { onLogin(signupEmail, signupName.trim()); }, 700);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Inter', sans-serif",
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)', top: '-200px', right: '-200px', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.10) 0%, transparent 70%)', bottom: '-200px', left: '-100px', pointerEvents: 'none' }} />

      <div style={{
        width: '100%', maxWidth: '420px', padding: '2.5rem',
        background: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(20px)',
        borderRadius: '24px',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.6)',
        animation: 'fadeInUp 0.5s ease-out',
      }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.75rem' }}>
          <div style={{ width: '46px', height: '46px', borderRadius: '14px', background: 'linear-gradient(135deg, #2563EB, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(37,99,235,0.35)' }}>
            <QrCode size={22} color="white" />
          </div>
          <div>
            <h1 style={{ color: '#F8FAFC', fontSize: '1.2rem', fontWeight: '700', margin: 0 }}>Qrypt</h1>
            <p style={{ color: '#64748B', fontSize: '0.78rem', margin: 0 }}>Enterprise Platform</p>
          </div>
        </div>

        {/* Tab switcher — only for login/signup */}
        {mode !== 'forgot' && (
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '4px', marginBottom: '1.75rem' }}>
            {['login', 'signup'].map(m => (
              <button key={m} onClick={() => switchMode(m)} style={{
                flex: 1, padding: '0.6rem', border: 'none', borderRadius: '9px',
                background: mode === m ? 'rgba(255,255,255,0.12)' : 'transparent',
                color: mode === m ? '#F8FAFC' : '#64748B',
                fontWeight: mode === m ? '700' : '500',
                fontSize: '0.9rem', fontFamily: 'inherit', cursor: 'pointer', transition: 'all 0.2s',
              }}>
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>
        )}

        {/* ── Sign In ── */}
        {mode === 'login' && (
          <>
            <h2 style={{ color: '#F8FAFC', fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.3rem', letterSpacing: '-0.025em' }}>Welcome back</h2>
            <p style={{ color: '#64748B', fontSize: '0.88rem', marginBottom: '1.5rem' }}>Sign in to your account to continue.</p>
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', color: '#94A3B8', fontSize: '0.82rem', fontWeight: '600', marginBottom: '6px' }}>Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#2563EB'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
              </div>
              <div>
                <label style={{ display: 'block', color: '#94A3B8', fontSize: '0.82rem', fontWeight: '600', marginBottom: '6px' }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password"
                    style={{ ...inputStyle, padding: '0.85rem 3rem 0.85rem 1rem' }}
                    onFocus={e => e.target.style.borderColor = '#2563EB'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#64748B', cursor: 'pointer', padding: 0 }}>
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <div style={{ textAlign: 'right', marginTop: '6px' }}>
                  <button type="button" onClick={() => { setMode('forgot'); setError(''); setResetSent(false); }}
                    style={{ background: 'none', border: 'none', color: '#3B82F6', fontSize: '0.8rem', fontWeight: '600', cursor: 'pointer', padding: 0, fontFamily: 'inherit' }}>
                    Forgot password?
                  </button>
                </div>
              </div>
              {error && <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '10px', padding: '0.7rem 1rem', color: '#FCA5A5', fontSize: '0.85rem' }}>{error}</div>}
              <button type="submit" disabled={loading} style={{ marginTop: '0.25rem', width: '100%', padding: '0.9rem', background: loading ? 'rgba(37,99,235,0.5)' : 'linear-gradient(135deg, #2563EB, #1D4ED8)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: '700', fontSize: '1rem', fontFamily: 'inherit', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: loading ? 'none' : '0 8px 20px rgba(37,99,235,0.3)', transition: 'all 0.2s' }}>
                {loading ? <><div style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />Signing in...</> : <><Zap size={18} />Sign In to Dashboard</>}
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                <span style={{ color: '#475569', fontSize: '0.8rem' }}>or</span>
                <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
              </div>
              <button type="button" onClick={() => onLogin('guest')}
                style={{ width: '100%', padding: '0.85rem', background: 'transparent', color: '#94A3B8', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontWeight: '600', fontSize: '0.95rem', fontFamily: 'inherit', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#F8FAFC'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94A3B8'; }}>
                Continue as Guest
              </button>
            </form>
          </>
        )}

        {/* ── Sign Up ── */}
        {mode === 'signup' && (
          <>
            <h2 style={{ color: '#F8FAFC', fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.3rem', letterSpacing: '-0.025em' }}>Create account</h2>
            <p style={{ color: '#64748B', fontSize: '0.88rem', marginBottom: '1.5rem' }}>Join Qrypt Enterprise today.</p>
            <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div>
                <label style={{ display: 'block', color: '#94A3B8', fontSize: '0.82rem', fontWeight: '600', marginBottom: '6px' }}>Full Name</label>
                <input type="text" value={signupName} onChange={e => setSignupName(e.target.value)} placeholder="e.g. Faizan P." style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#2563EB'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
              </div>
              <div>
                <label style={{ display: 'block', color: '#94A3B8', fontSize: '0.82rem', fontWeight: '600', marginBottom: '6px' }}>Email Address</label>
                <input type="email" value={signupEmail} onChange={e => setSignupEmail(e.target.value)} placeholder="you@example.com" style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#2563EB'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
              </div>
              <div>
                <label style={{ display: 'block', color: '#94A3B8', fontSize: '0.82rem', fontWeight: '600', marginBottom: '6px' }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <input type={showSignupPass ? 'text' : 'password'} value={signupPassword} onChange={e => setSignupPassword(e.target.value)} placeholder="Min. 6 characters"
                    style={{ ...inputStyle, padding: '0.85rem 3rem 0.85rem 1rem' }}
                    onFocus={e => e.target.style.borderColor = '#2563EB'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                  <button type="button" onClick={() => setShowSignupPass(!showSignupPass)}
                    style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#64748B', cursor: 'pointer', padding: 0 }}>
                    {showSignupPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <div>
                <label style={{ display: 'block', color: '#94A3B8', fontSize: '0.82rem', fontWeight: '600', marginBottom: '6px' }}>Confirm Password</label>
                <input type="password" value={signupConfirm} onChange={e => setSignupConfirm(e.target.value)} placeholder="Re-enter your password" style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#2563EB'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
              </div>
              {error && <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '10px', padding: '0.7rem 1rem', color: '#FCA5A5', fontSize: '0.85rem' }}>{error}</div>}
              <button type="submit" disabled={loading} style={{ marginTop: '0.25rem', width: '100%', padding: '0.9rem', background: loading ? 'rgba(37,99,235,0.5)' : 'linear-gradient(135deg, #7C3AED, #2563EB)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: '700', fontSize: '1rem', fontFamily: 'inherit', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: loading ? 'none' : '0 8px 20px rgba(124,58,237,0.3)', transition: 'all 0.2s' }}>
                {loading ? <><div style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />Creating account...</> : <><UserPlus size={18} />Create My Account</>}
              </button>
            </form>
          </>
        )}

        {/* ── Forgot Password ── */}
        {mode === 'forgot' && (
          <>
            <button onClick={() => switchMode('login')} style={{ background: 'none', border: 'none', color: '#64748B', cursor: 'pointer', padding: 0, fontFamily: 'inherit', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '1.25rem' }}>
              ← Back to Sign In
            </button>
            <h2 style={{ color: '#F8FAFC', fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.3rem', letterSpacing: '-0.025em' }}>Reset Password</h2>
            <p style={{ color: '#64748B', fontSize: '0.88rem', marginBottom: '1.5rem' }}>Enter your email and we'll send a reset link.</p>
            {!resetSent ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', color: '#94A3B8', fontSize: '0.82rem', fontWeight: '600', marginBottom: '6px' }}>Email Address</label>
                  <input type="email" value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} placeholder="you@example.com" style={inputStyle}
                    onFocus={e => e.target.style.borderColor = '#2563EB'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                </div>
                <button onClick={() => { if (forgotEmail) setResetSent(true); }}
                  style={{ width: '100%', padding: '0.9rem', background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: '700', fontSize: '1rem', fontFamily: 'inherit', cursor: 'pointer', boxShadow: '0 8px 20px rgba(37,99,235,0.3)' }}>
                  Send Reset Link
                </button>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '1.5rem' }}>✅</div>
                <p style={{ color: '#F8FAFC', fontWeight: '700', fontSize: '1rem', marginBottom: '6px' }}>Check your inbox!</p>
                <p style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: '1.5rem' }}>A reset link has been sent to <strong style={{ color: '#94A3B8' }}>{forgotEmail}</strong>.</p>
                <button onClick={() => switchMode('login')} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#94A3B8', padding: '0.7rem 1.5rem', borderRadius: '10px', fontWeight: '600', fontSize: '0.9rem', fontFamily: 'inherit', cursor: 'pointer' }}>
                  Back to Sign In
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

export default Login;
