import { useState, useEffect } from 'react';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [showAuth, setShowAuth] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const handleLoginSuccess = () => {
    setToken(localStorage.getItem('token'));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setShowAuth(false);
  };

  if (token) {
    return (
      <Dashboard 
        theme={theme} 
        setTheme={setTheme} 
        onLogout={handleLogout} 
      />
    );
  }

  if (showAuth) {
    return (
      <div>
        <button
          onClick={() => setShowAuth(false)}
          className="fixed top-4 left-4 px-3 py-1.5 text-xs font-medium text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-800 rounded-xl transition cursor-pointer z-50"
        >
          ← Back to Home
        </button>
        <Auth onLoginSuccess={handleLoginSuccess} />
      </div>
    );
  }

  return <Landing onGetStarted={() => setShowAuth(true)} theme={theme} setTheme={setTheme} />;
}