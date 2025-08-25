// src/components/BottomNavigation.js
import React from 'react';
import { Home, Scan, Settings, User } from 'lucide-react';

const BottomNavigation = ({ currentView, onViewChange }) => {
  const navigationItems = [
    {
      id: 'main',
      label: 'Home',
      icon: Home,
      isActive: currentView === 'main' || currentView === 'home'
    },
    {
      id: 'scan',
      label: 'Scan',
      icon: Scan,
      isActive: currentView === 'scan'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      isActive: currentView === 'settings'
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: User,
      isActive: currentView === 'profile'
    }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 shadow-lg">
      <div className="flex justify-around">
        {navigationItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex flex-col items-center p-3 rounded-lg transition-colors ${
                item.isActive 
                  ? 'bg-blue-100 text-blue-600' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <IconComponent className="w-6 h-6" />
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNavigation;

