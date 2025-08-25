// src/webapp/components/Sidebar.js
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../common/context/AuthContext';
import { LayoutDashboard, Settings, User, LogOut, Package } from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  const navLinkClasses = ({ isActive }) =>
    `flex items-center px-4 py-3 rounded-lg transition-colors duration-200 text-sm font-medium ${
      isActive
        ? 'bg-blue-600 text-white shadow-sm'
        : 'text-gray-700 hover:bg-gray-200'
    }`;

  return (
    <aside className="w-64 bg-white flex-shrink-0 flex flex-col border-r">
      <div className="h-16 flex items-center justify-center border-b px-4">
        <Package className="w-7 h-7 text-blue-600" />
        <h1 className="text-xl font-bold text-gray-800 ml-2">Warehouse</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map(item => (
          <NavLink key={item.to} end to={item.to} className={navLinkClasses}>
            <item.icon className="w-5 h-5 mr-3" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="px-4 py-4 border-t">
        <NavLink to="/profile" className={navLinkClasses}>
          <User className="w-5 h-5 mr-3" />
          <span>{user?.username || 'Profile'}</span>
        </NavLink>
        <button
          onClick={handleLogout}
          className="w-full flex items-center mt-2 px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-red-100 hover:text-red-700 transition-colors duration-200"
        >
          <LogOut className="w-5 h-5 mr-3" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

// // src/webapp/components/Sidebar.js
// import React from 'react';
// import { NavLink, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../common/context/AuthContext';
// // 👇 ลบ QrCode ออกจาก import
// import { LayoutDashboard, Settings, User, LogOut, Package } from 'lucide-react';

// const Sidebar = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };

//   // 👇 ลบ object ของ Scan ออกจาก array นี้
//   const navItems = [
//     { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
//     // { to: '/scan', icon: QrCode, label: 'Scan' }, <-- ลบบรรทัดนี้
//     { to: '/settings', icon: Settings, label: 'Settings' },
//   ];

//   const navLinkClasses = ({ isActive }) =>
//     `flex items-center px-4 py-3 rounded-lg transition-colors duration-200 ${
//       isActive
//         ? 'bg-blue-600 text-white shadow-md'
//         : 'text-gray-600 hover:bg-gray-200'
//     }`;

//   return (
//     <aside className="w-64 bg-white flex-shrink-0 flex flex-col border-r">
//       <div className="h-20 flex items-center justify-center border-b">
//         <Package className="w-8 h-8 text-blue-600" />
//         <h1 className="text-xl font-bold ml-2">Warehouse</h1>
//       </div>
//       <nav className="flex-1 px-4 py-6 space-y-2">
//         {navItems.map(item => (
//           <NavLink key={item.label} to={item.to} className={navLinkClasses}>
//             <item.icon className="w-5 h-5 mr-3" />
//             <span>{item.label}</span>
//           </NavLink>
//         ))}
//       </nav>
//       <div className="px-4 py-4 border-t">
//         <NavLink to="/profile" className={navLinkClasses}>
//           <User className="w-5 h-5 mr-3" />
//           <span>{user?.username || 'Profile'}</span>
//         </NavLink>
//         <button
//           onClick={handleLogout}
//           className="w-full flex items-center mt-2 px-4 py-3 rounded-lg text-gray-600 hover:bg-red-100 hover:text-red-700 transition-colors duration-200"
//         >
//           <LogOut className="w-5 h-5 mr-3" />
//           <span>Logout</span>
//         </button>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;