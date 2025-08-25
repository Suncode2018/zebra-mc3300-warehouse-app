// src/components/Profile.js
import React, { useState } from 'react';
import { User, LogOut, Settings, Shield, Bell, HelpCircle } from 'lucide-react';
import StatusBar from './StatusBar';
import BottomNavigation from './BottomNavigation';

const Profile = ({ username, currentView, onViewChange, onLogout, onBack }) => {
  const [currentTime] = useState(new Date());

  const profileMenuItems = [
    {
      title: 'Account Settings',
      subtitle: 'Manage your account preferences',
      icon: Settings,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      onClick: () => console.log('Account Settings')
    },
    {
      title: 'Security',
      subtitle: 'Password and security settings',
      icon: Shield,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      onClick: () => console.log('Security Settings')
    },
    {
      title: 'Notifications',
      subtitle: 'Configure notification preferences',
      icon: Bell,
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-600',
      onClick: () => console.log('Notification Settings')
    },
    {
      title: 'Help & Support',
      subtitle: 'Get help and contact support',
      icon: HelpCircle,
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      onClick: () => console.log('Help & Support')
    }
  ];

  const userStats = [
    { label: 'Tasks Completed Today', value: '24' },
    { label: 'Items Scanned', value: '147' },
    { label: 'Hours Active', value: '6.5' }
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <StatusBar />
      
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4 flex justify-between items-center">
        <button 
          onClick={onBack}
          className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
        >
          ← Back
        </button>
        <h1 className="text-xl font-bold text-gray-800">Profile</h1>
        <div className="w-12"></div>
      </div>

      <div className="flex-1 p-4 pb-20">
        {/* Profile Header */}
        <div className="bg-white rounded-xl p-6 shadow-sm border mb-6 text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <User className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-1">{username}</h2>
          <p className="text-gray-600 mb-3">Warehouse Operator</p>
          <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Active
          </div>
        </div>

        {/* Daily Stats */}
        <div className="bg-white rounded-xl shadow-sm border mb-6">
          <div className="p-4 border-b">
            <h3 className="font-semibold text-gray-800">Today's Performance</h3>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 gap-4">
              {userStats.map((stat, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">{stat.label}</span>
                  <span className="text-lg font-bold text-gray-800">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Account Information */}
        <div className="bg-white rounded-xl shadow-sm border mb-6">
          <div className="p-4 border-b">
            <h3 className="font-semibold text-gray-800">Account Information</h3>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Username</span>
              <span className="font-semibold text-gray-800">{username}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Role</span>
              <span className="font-semibold text-gray-800">Warehouse Operator</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Department</span>
              <span className="font-semibold text-gray-800">Logistics</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Last Login</span>
              <span className="font-semibold text-gray-800">
                {currentTime.toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  year: 'numeric'
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-3 mb-6">
          {profileMenuItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <button
                key={index}
                onClick={item.onClick}
                className="w-full bg-white p-4 rounded-xl shadow-sm border hover:bg-gray-50 transition-colors flex items-center gap-4"
              >
                <div className={`w-12 h-12 ${item.iconBg} rounded-full flex items-center justify-center`}>
                  <IconComponent className={`w-6 h-6 ${item.iconColor}`} />
                </div>
                <div className="text-left flex-1">
                  <p className="font-semibold text-gray-800">{item.title}</p>
                  <p className="text-sm text-gray-600">{item.subtitle}</p>
                </div>
                <div className="text-gray-400">›</div>
              </button>
            );
          })}
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="w-full bg-red-600 text-white p-4 rounded-xl font-semibold hover:bg-red-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>

      <BottomNavigation currentView={currentView} onViewChange={onViewChange} />
    </div>
  );
};

export default Profile;

