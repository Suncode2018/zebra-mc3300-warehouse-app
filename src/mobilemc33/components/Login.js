// src/mobilemc33/components/Login.js
import React, { useState } from 'react';
import { Package, AlertCircle } from 'lucide-react';
import StatusBar from './StatusBar';
import { useAuth } from '../../common/context/AuthContext';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();

  const handleLogin = async () => {
    if (loading) return;
    setLoading(true);
    setError('');
    
    try {
      // ✅ ไม่จำเป็นต้องดึงค่าจาก .env ในส่วนนี้แล้ว เพราะ proxy จะจัดการให้
      // แต่เรายังเก็บ .env ไว้ใช้ตอน build for production ได้

      // 👇👇👇 ** การเปลี่ยนแปลงที่สำคัญที่สุดอยู่ตรงนี้ ** 👇👇👇
      const response = await fetch('/token', { // <--- ใช้ Relative Path
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          grant_type: 'password',
          username: username,
          password: password,
          scope: '',
          client_id: process.env.REACT_APP_CLIENT_ID || 'string',
          client_secret: process.env.REACT_APP_CLIENT_SECRET || '********'
        })
      });

      if (response.ok) {
        const data = await response.json();
        const userData = { 
          username, 
          role: 'Warehouse Operator',
          loginTime: new Date().toISOString()
        };
        login(userData, data.access_token);
      } else {
        const errorData = await response.json().catch(() => null);
        setError(errorData?.detail || 'Invalid username or password.');
      }
    } catch (err) {
      console.error("Login API call failed:", err);
      // เมื่อใช้ proxy, error ประเภทนี้มักจะเกิดจาก server ปลายทางไม่ทำงาน
      setError('Login failed. Cannot connect to API server.'); 
    } finally {
      setLoading(false);
    }
  };

  // --- ส่วน JSX ที่เหลือเหมือนเดิมทุกประการ ---
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-800 flex flex-col">
      <StatusBar />
      
      <form 
        onSubmit={(e) => { 
          e.preventDefault(); 
          handleLogin();
        }}
        className="flex-1 flex flex-col justify-center items-center p-6"
      >
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-10 h-10 text-blue-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Warehouse App</h1>
            <p className="text-gray-600">Sign in to continue</p>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                placeholder="Enter username"
                disabled={loading}
                autoComplete="username"
                autoFocus
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                placeholder="Enter password"
                disabled={loading}
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !username || !password}
              className="w-full bg-blue-600 text-white p-4 rounded-xl font-semibold text-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Signing in...</span>
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;