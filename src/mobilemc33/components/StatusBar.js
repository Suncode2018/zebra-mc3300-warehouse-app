// src/mobilemc33/components/StatusBar.js
import React, { useState, useEffect } from 'react';
import { Wifi, BatteryFull } from 'lucide-react'; // ใช้ไอคอนจาก lucide-react เพื่อความสวยงาม

const StatusBar = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  // ลบ setWifiConnected ที่ไม่ได้ใช้งานออกไป
  const [wifiConnected] = useState(true); 
  const [batteryLevel, setBatteryLevel] = useState(85); // สมมติค่าแบตเตอรี่เริ่มต้น

  useEffect(() => {
    // อัปเดตเวลาทุกๆ 1 นาทีก็เพียงพอ ไม่จำเป็นต้องทุกวินาที
    const timer = setInterval(() => setCurrentTime(new Date()), 60000); 
    
    // จำลองการอัปเดตสถานะแบตเตอรี่ (ในแอปจริงอาจต้องใช้ API ของอุปกรณ์)
    const batteryInterval = setInterval(() => {
      setBatteryLevel(prev => (prev > 5 ? prev - 1 : 100)); // จำลองแบตลดแล้วชาร์จใหม่
    }, 5 * 60000); // อัปเดตทุก 5 นาที

    return () => {
      clearInterval(timer);
      clearInterval(batteryInterval);
    };
  }, []);

  return (
    <div className="bg-gray-900 text-white px-4 py-1 flex justify-between items-center text-xs font-sans safe-area-top no-print">
      <div className="flex items-center gap-1">
        <Wifi size={14} className={wifiConnected ? 'text-white' : 'text-gray-500'} />
        <span>Carrier</span>
      </div>
      <div className="font-semibold">
        {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
      <div className="flex items-center gap-1">
        <span>{batteryLevel}%</span>
        <BatteryFull size={16} />
      </div>
    </div>
  );
};

export default StatusBar;

