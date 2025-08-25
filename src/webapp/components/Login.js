// src/webapp/components/Login.js
import React, { useState } from 'react';
import { Package, AlertCircle } from 'lucide-react';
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
      const response = await fetch('/token', {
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
        const userData = { username, role: 'Web User' };
        login(userData, data.access_token);
      } else {
        const errorData = await response.json().catch(() => null);
        setError(errorData?.detail || 'Invalid username or password.');
      }
    } catch (err) {
      setError('Login failed. Please check network connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-4">
      <form 
        onSubmit={(e) => { e.preventDefault(); handleLogin(); }}
        className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Warehouse Web App</h1>
          <p className="text-gray-600">Please sign in to your account</p>
        </div>

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert">
            <div className="flex">
              <AlertCircle className="w-5 h-5 mr-3"/>
              <div>
                <p className="font-bold">Login Error</p>
                <p>{error}</p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="username">Username</label>
            <input
              id="username" type="text" value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., rungsun" disabled={loading} autoComplete="username" autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">Password</label>
            <input
              id="password" type="password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., 1234" disabled={loading} autoComplete="current-password"
            />
          </div>
          <button
            type="submit" disabled={loading || !username || !password}
            className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Signing in...</span>
              </>
            ) : 'Sign In'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;




// // src/webapp/components/Login.js
// // โค้ดส่วนนี้สามารถคัดลอกมาจาก 'src/mobilemc33/components/Login.js' ได้เลย
// // แค่ตรวจสอบ Path การ import ให้ถูกต้อง

// import React, { useState } from 'react';
// import { Package, AlertCircle } from 'lucide-react';
// import { useAuth } from '../../common/context/AuthContext';

// // ... เนื้อหา Component ทั้งหมดเหมือนกับไฟล์ Login.js ของ mobile ...
// // ไม่ต้อง import StatusBar เพราะหน้า Login ของเว็บอาจจะไม่จำเป็นต้องมี

// const Login = () => {
//   // ... เนื้อหาเหมือนเดิม ...
//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center">
//       {/* UI อาจจะปรับให้ดูเรียบง่ายขึ้นสำหรับ Desktop */}
//       <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
//         {/* ... เนื้อหาฟอร์มเหมือนเดิม ... */}
//       </div>
//     </div>
//   );
// };

// export default Login; // อย่าลืม export