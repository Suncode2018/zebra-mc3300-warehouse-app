// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // <--- ต้องมี
import { AuthProvider } from './common/context/AuthContext'; // <--- ต้องมี

import './common/styles/index.css';

let App;
// ใช้ process.env เพื่อเลือก App ที่จะ Render
const platform = process.env.REACT_APP_PLATFORM;

console.log(`Platform determined by REACT_APP_PLATFORM: ${platform}`);

if (platform === 'webapp') {
  App = require('./webapp/App').default;
} else {
  // ให้ mobile เป็น default
  App = require('./mobilemc33/App').default;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* 👇👇👇 ตรวจสอบให้แน่ใจว่ามี 2 บรรทัดนี้ครอบ App อยู่ 👇👇👇 */}
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);


// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import '../common/styles/index.css'; // ใช้ CSS กลาง
// import App from './App'; // Import จากโฟลเดอร์เดียวกัน

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );