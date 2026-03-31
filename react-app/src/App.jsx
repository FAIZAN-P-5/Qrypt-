import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import Home from './pages/Home';
import HistoryPage from './pages/History';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import './index.css';

function AppInner() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('qrypt-logged-in') === 'true';
  });

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('qrypt-qr-history');
    return saved ? JSON.parse(saved) : [];
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('qrypt-theme') || 'light';
  });

  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('qrypt-username') || 'Faizan P.';
  });

  const [welcomeMsg, setWelcomeMsg] = useState('');

  useEffect(() => {
    localStorage.setItem('qrypt-qr-history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('qrypt-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('qrypt-username', userName);
  }, [userName]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleLogin = (email, name) => {
    localStorage.setItem('qrypt-logged-in', 'true');
    if (email === 'guest') {
      setUserName('Guest User');
      setWelcomeMsg('Welcome, Guest! 👋');
    } else if (name) {
      setUserName(name);
      setWelcomeMsg(`Welcome, ${name.split(' ')[0]}! 🎉`);
    } else {
      setWelcomeMsg(`Welcome back, ${userName.split(' ')[0]}! 🎉`);
    }
    setIsLoggedIn(true);
    navigate('/');
    setTimeout(() => setWelcomeMsg(''), 3500);
  };

  const handleSignOut = () => {
    localStorage.removeItem('qrypt-logged-in');
    setIsLoggedIn(false);
    navigate('/');
  };

  const addHistoryItem = (text) => {
    const newItem = { id: Date.now(), text, date: new Date().toLocaleString() };
    setHistory((prev) => [newItem, ...prev].slice(0, 10));
  };

  const deleteHistoryItem = (id) => {
    setHistory((prev) => prev.filter(item => item.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="dashboard-layout">
      <Sidebar historyCount={history.length} theme={theme} toggleTheme={toggleTheme} userName={userName} onSignOut={handleSignOut} />
      
      <button 
         className="theme-float-btn" 
         onClick={toggleTheme}
         title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
      >
        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
      </button>

      {/* Welcome Toast */}
      {welcomeMsg && (
        <div style={{
          position: 'fixed',
          top: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
          color: 'white',
          padding: '0.85rem 1.75rem',
          borderRadius: '100px',
          fontWeight: '700',
          fontSize: '1rem',
          boxShadow: '0 8px 30px rgba(37,99,235,0.4)',
          zIndex: 9999,
          animation: 'slideDown 0.4s ease-out',
          whiteSpace: 'nowrap',
        }}>
          {welcomeMsg}
        </div>
      )}

      <main className="dashboard-main">
        <Routes>
          <Route path="/" element={<Home onGenerate={addHistoryItem} />} />
          <Route path="/history" element={
            <div className="page-container">
              <header className="page-header">
                <h1 className="page-title">Generate History</h1>
                <p className="page-subtitle">Manage and review your previously generated QR codes across the organization.</p>
              </header>
              <div className="card">
                <div className="card-body">
                   <HistoryPage history={history} onDelete={deleteHistoryItem} onClear={clearHistory} />
                </div>
              </div>
            </div>
          } />
          <Route path="/settings" element={<Settings userName={userName} setUserName={setUserName} theme={theme} toggleTheme={toggleTheme} />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppInner />
    </Router>
  );
}

export default App;
