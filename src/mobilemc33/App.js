// src/mobilemc33/App.js
import React from 'react';
// 👇 ตรวจสอบว่าได้ import มาจาก 'react-router-dom' ตรงๆ ไม่ใช่จาก path อื่น
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'; 

// 👇 แก้ไข Path ตรงนี้ให้ถูกต้อง
import { useAuth } from '../common/context/AuthContext'; 

// Import components ของ mobile จากโฟลเดอร์ components
import Login from './components/Login';
import MainLayout from './components/MainLayout';
import Profile from './components/Profile';
import Scan from './components/Scan';
import Settings from './components/Settings';

// Component สำหรับป้องกันการเข้าถึงหน้า (Route) ที่ต้องมีการ Login
const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useAuth();
  const location = useLocation();

  if (!isLoggedIn) {
    // ถ้ายังไม่ล็อกอิน ให้ Redirect ไปยังหน้า login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
};

const App = () => {
  const { isLoggedIn, isLoading } = useAuth();

  // แสดงหน้า Loading ขณะที่กำลังตรวจสอบ session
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

  return (
    <Routes>
      {/* Route สำหรับหน้า Login */}
      <Route path="/login" element={isLoggedIn ? <Navigate to="/" /> : <Login />} />
      
      {/* Route ที่ต้องมีการล็อกอิน จะถูกครอบด้วย ProtectedRoute */}
      <Route 
        path="/" 
        element={<ProtectedRoute><MainLayout /></ProtectedRoute>} 
      />
      <Route 
        path="/scan" 
        element={<ProtectedRoute><Scan /></ProtectedRoute>} 
      />
      <Route 
        path="/settings" 
        element={<ProtectedRoute><Settings /></ProtectedRoute>} 
      />
      <Route 
        path="/profile" 
        element={<ProtectedRoute><Profile /></ProtectedRoute>} 
      />

      {/* ถ้าผู้ใช้เข้า URL ที่ไม่มีอยู่จริง, ให้ Redirect กลับไปหน้าหลัก */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default App;

