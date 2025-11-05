import React, { useState } from 'react';
import AuthPage from './pages/AuthPage';
import ConfigPage from './pages/ConfigPage';
import DashboardPage from './pages/DashboardPage';

function App() {
  const [currentPage, setCurrentPage] = useState('auth');
  const [isSignUp, setIsSignUp] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  const handleAuthenticate = (email, password) => {
    setUserEmail(email);
    setCurrentPage('config');
  };

  const handleConfigSubmit = (key) => {
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentPage('auth');
    setIsSignUp(false);
    setUserEmail('');
  };

  return (
    <div className="bg-white">
      {currentPage === 'auth' && (
        <AuthPage
          isSignUp={isSignUp}
          setIsSignUp={setIsSignUp}
          onAuthenticate={handleAuthenticate}
        />
      )}
      {currentPage === 'config' && (
        <ConfigPage
          onConfigSubmit={handleConfigSubmit}
          onLogout={handleLogout}
        />
      )}
      {currentPage === 'dashboard' && (
        <DashboardPage userEmail={userEmail} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;