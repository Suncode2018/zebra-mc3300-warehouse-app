// src/App.js - Main Application Component
import React, { useState, useEffect } from 'react';
import Login from './Login';
import MainLayout from './MainLayout';
import Profile from './Profile';
import Scan from './Scan';
import Settings from './Settings';

const App = () => {
  const [currentView, setCurrentView] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [authToken, setAuthToken] = useState(null);
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    const checkExistingSession = () => {
      const savedToken = localStorage.getItem('authToken');
      const savedUser = localStorage.getItem('userData');
      
      if (savedToken && savedUser) {
        try {
          const userData = JSON.parse(savedUser);
          setAuthToken(savedToken);
          setUser(userData);
          setIsLoggedIn(true);
          setCurrentView('main');
        } catch (error) {
          console.error('Error parsing saved user data:', error);
          localStorage.removeItem('authToken');
          localStorage.removeItem('userData');
        }
      }
      setIsLoading(false);
    };

    checkExistingSession();
  }, []);

  const handleLogin = (authData, username) => {
    const token = authData?.access_token || 'demo_token_' + Date.now();
    const userData = { 
      username, 
      role: 'Warehouse Operator',
      department: 'Logistics',
      loginTime: new Date().toISOString()
    };

    setAuthToken(token);
    setUser(userData);
    setIsLoggedIn(true);
    setCurrentView('main');
    setLoginError('');

    // Save session data
    localStorage.setItem('authToken', token);
    localStorage.setItem('userData', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('login');
    setUser(null);
    setAuthToken(null);
    setLoginError('');

    // Clear session data
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
  };

  const handleBack = () => {
    setCurrentView('main');
  };

  const handleProfileClick = () => {
    setCurrentView('profile');
  };

  // Show loading screen while checking session
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  // If not logged in, show login screen
  if (!isLoggedIn) {
    return (
      <Login 
        onLogin={handleLogin} 
        error={loginError}
      />
    );
  }

  // Render appropriate component based on current view
  switch (currentView) {
    case 'profile':
      return (
        <Profile
          username={user.username}
          user={user}
          currentView={currentView}
          onViewChange={handleViewChange}
          onLogout={handleLogout}
          onBack={handleBack}
        />
      );
    
    case 'scan':
      return (
        <Scan
          currentView={currentView}
          onViewChange={handleViewChange}
          onBack={handleBack}
          user={user}
          authToken={authToken}
        />
      );
    
    case 'settings':
      return (
        <Settings
          currentView={currentView}
          onViewChange={handleViewChange}
          onBack={handleBack}
          user={user}
        />
      );
    
    case 'inventory':
      return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
          <div className="bg-white rounded-xl p-8 shadow-sm border text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📦</span>
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Inventory Management</h2>
            <p className="text-gray-600 mb-6">This feature is coming soon...</p>
            <button
              onClick={handleBack}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      );
    
    case 'tasks':
      return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
          <div className="bg-white rounded-xl p-8 shadow-sm border text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✅</span>
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Task Management</h2>
            <p className="text-gray-600 mb-6">This feature is coming soon...</p>
            <button
              onClick={handleBack}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      );
    
    case 'main':
    default:
      return (
        <MainLayout
          username={user.username}
          user={user}
          currentView={currentView}
          onViewChange={handleViewChange}
          onProfileClick={handleProfileClick}
          authToken={authToken}
        />
      );
  }
};

// Asegúrate de que esta línea esté al final del archivo
export default App;