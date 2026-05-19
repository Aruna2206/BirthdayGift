import { useState, useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { createAppRouter } from './routes';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem('isLoggedIn') === 'true';
  });
  
  const [lastActivity, setLastActivity] = useState(() => {
    const saved = sessionStorage.getItem('lastActivity');
    return saved ? parseInt(saved) : Date.now();
  });

  useEffect(() => {
    if (!isLoggedIn) return;

    const checkInactivity = setInterval(() => {
      const now = Date.now();
      const last = parseInt(sessionStorage.getItem('lastActivity') || now.toString());
      
      // Logout after 5 minutes of inactivity
      if (now - last > 5 * 60 * 1000) {
        handleLogout();
      }
    }, 1000);

    const updateActivity = () => {
      const now = Date.now();
      setLastActivity(now);
      sessionStorage.setItem('lastActivity', now.toString());
    };

    window.addEventListener('mousemove', updateActivity);
    window.addEventListener('keypress', updateActivity);
    window.addEventListener('click', updateActivity);
    window.addEventListener('scroll', updateActivity);

    return () => {
      clearInterval(checkInactivity);
      window.removeEventListener('mousemove', updateActivity);
      window.removeEventListener('keypress', updateActivity);
      window.removeEventListener('click', updateActivity);
      window.removeEventListener('scroll', updateActivity);
    };
  }, [isLoggedIn]);

  const handleLogin = () => {
    const now = Date.now();
    setIsLoggedIn(true);
    setLastActivity(now);
    sessionStorage.setItem('isLoggedIn', 'true');
    sessionStorage.setItem('lastActivity', now.toString());
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('lastActivity');
  };

  const router = createAppRouter({ 
    isLoggedIn, 
    onLogin: handleLogin, 
    onLogout: handleLogout 
  });

  return <RouterProvider router={router} />;
}
