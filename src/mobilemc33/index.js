import React from 'react';
import ReactDOM from 'react-dom/client';
import '../common/styles/index.css'; // ใช้ CSS กลาง
import App from './App'; // Import จากโฟลเดอร์เดียวกัน

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);