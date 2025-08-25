// src/webapp/App.js
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../common/context/AuthContext'; 

// Import Layout และ Pages
import WebAppLayout from './components/WebAppLayout';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import Profile from './components/Profile';

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

const App = () => {
  const { isLoggedIn, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={isLoggedIn ? <Navigate to="/" /> : <Login />} />
      
      <Route path="/" element={<ProtectedRoute><WebAppLayout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="settings" element={<Settings />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default App;


// // src/webapp/App.js
// import React from 'react';

// const App = () => {
//   return (
//     <div style={{ padding: '20px', backgroundColor: 'lightgreen', fontSize: '24px' }}>
//       Web App is working!
//     </div>
//   );
// };

// export default App;


// // src/webapp/App.js
// import React from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import { useAuth } from '../common/context/AuthContext'; 

// // Import Layout และ Pages
// import WebAppLayout from './components/WebAppLayout';
// import Login from './components/Login';
// import Dashboard from './components/Dashboard';
// // import Scan from './components/Scan'; // <-- 1. ลบ import ของ Scan
// import Settings from './components/Settings';
// import Profile from './components/Profile';

// const ProtectedRoute = ({ children }) => {
//   const { isLoggedIn } = useAuth();
//   return isLoggedIn ? children : <Navigate to="/login" replace />;
// };

// const App = () => {
//   const { isLoggedIn, isLoading } = useAuth();

//   if (isLoading) {
//     return (
//       <div className="h-screen flex items-center justify-center">
//         <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
//       </div>
//     );
//   }

//   return (
//     <Routes>
//       <Route path="/login" element={isLoggedIn ? <Navigate to="/" /> : <Login />} />
      
//       <Route 
//         path="/" 
//         element={<ProtectedRoute><WebAppLayout /></ProtectedRoute>}
//       >
//         <Route index element={<Dashboard />} /> 
//         {/* <Route path="scan" element={<Scan />} /> <-- 2. ลบ Route ของ Scan */}
//         <Route path="settings" element={<Settings />} />
//         <Route path="profile" element={<Profile />} />
//       </Route>

//       <Route path="*" element={<Navigate to="/" />} />
//     </Routes>
//   );
// };

// export default App;