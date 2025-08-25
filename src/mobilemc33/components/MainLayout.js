// src/mobilemc33/components/MainLayout.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
// 👇 แก้ไขบรรทัดนี้: ลบ 'Package' ที่ไม่ได้ใช้งานออก
import { Search, ClipboardList } from 'lucide-react'; 
import StatusBar from './StatusBar';
import BottomNavigation from './BottomNavigation';
import { useAuth } from '../../common/context/AuthContext';

const MainLayout = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const username = user ? user.username : 'Guest';

  const handleProfileClick = () => {
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <StatusBar />
      
      <main className="flex-1 p-4 pb-24">
        <header className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-600">Welcome, {username}</p>
          </div>
          <button
            onClick={handleProfileClick}
            className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-xl shadow-sm"
          >
            👤
          </button>
        </header>

        <section className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow-sm border">
            <div className="text-2xl mb-2 text-green-500">✅</div>
            <div className="text-2xl font-bold text-gray-800">127</div>
            <div className="text-gray-500 text-sm">Completed Tasks</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border">
            <div className="text-2xl mb-2 text-yellow-500">📦</div>
            <div className="text-2xl font-bold text-gray-800">23</div>
            <div className="text-gray-500 text-sm">Pending Items</div>
          </div>
        </section>

        <section className="space-y-4">
          <button
            onClick={() => navigate('/scan')}
            className="w-full bg-blue-600 text-white p-5 rounded-xl flex items-center gap-4 shadow-lg hover:bg-blue-700 transition-all"
          >
            <Search className="w-8 h-8" />
            <div className="text-left">
              <div className="font-semibold text-lg">Scan Item</div>
              <div className="text-blue-100 text-sm">Scan product or location barcode</div>
            </div>
          </button>

          <button
            onClick={() => alert('Inventory Check feature coming soon!')}
            className="w-full bg-green-600 text-white p-5 rounded-xl flex items-center gap-4 shadow-lg hover:bg-green-700 transition-all"
          >
            <ClipboardList className="w-8 h-8" />
            <div className="text-left">
              <div className="font-semibold text-lg">Inventory Check</div>
              <div className="text-green-100 text-sm">View and update stock levels</div>
            </div>
          </button>
        </section>
      </main>

      <BottomNavigation />
    </div>
  );
};

export default MainLayout;


