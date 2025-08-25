import React, { useState } from 'react';
import StatusBar from './StatusBar';
import BottomNavigation from './BottomNavigation';

const Settings = ({ currentView, onViewChange, onBack }) => {
  const [settings, setSettings] = useState({
    sound: true,
    wifi: true,
    notifications: true
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <StatusBar />
      
      <div className="bg-white p-4 flex justify-between items-center border-b">
        <button onClick={onBack} className="text-blue-600">← Back</button>
        <h1 className="text-xl font-bold">Settings</h1>
        <div></div>
      </div>

      <div className="p-4 pb-20">
        <div className="bg-white rounded-xl p-4 mb-4">
          <h3 className="font-bold mb-4">System Settings</h3>
          
          <div className="space-y-4">
            {Object.entries(settings).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center">
                <div>
                  <span className="capitalize font-medium">{key}</span>
                </div>
                <button
                  onClick={() => toggleSetting(key)}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    value ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                      value ? 'translate-x-6' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center p-4">
          <p className="text-gray-500">Warehouse App v1.2.0</p>
        </div>
      </div>

      <BottomNavigation currentView={currentView} onViewChange={onViewChange} />
    </div>
  );
};

export default Settings;