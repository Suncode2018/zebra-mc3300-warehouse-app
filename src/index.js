// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // 1. Import BrowserRouter
import { AuthProvider } from './common/context/AuthContext'; // 2. Import AuthProvider

import './common/styles/index.css';

// Logic การเลือก App ยังคงเหมือนเดิม
let App;
const platform = process.env.REACT_APP_PLATFORM || 'mobilemc33'; // ให้มีค่า default

if (platform === 'webapp') {
  App = require('./webapp/App').default;
} else {
  App = require('./mobilemc33/App').default;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* 3. ครอบ App ทั้งหมดด้วย BrowserRouter และ AuthProvider */}
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);



