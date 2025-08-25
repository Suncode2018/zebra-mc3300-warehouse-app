// src/mobilemc33/components/Scan.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QrCode, X, CheckCircle } from 'lucide-react'; // แก้ไข: ลบ Package ออก
import StatusBar from './StatusBar';
import BottomNavigation from './BottomNavigation';

// ... โค้ดที่เหลือเหมือนเดิมจากคำตอบก่อนหน้า ...
// (โค้ด Scan.js จากคำตอบก่อนหน้าถูกต้องแล้ว แค่ลบ import ที่ไม่ได้ใช้ออก)

const Scan = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const handleScan = () => {
    setIsScanning(true);
    setResult(null);

    console.log("Pretending to activate hardware scanner...");
    
    setTimeout(() => {
      const scannedData = {
        code: `Zebra-${Math.floor(100000 + Math.random() * 900000)}`,
        name: 'Industrial Grade Widgets',
        location: `A-${Math.floor(1 + Math.random() * 10)}-${Math.floor(10 + Math.random() * 90)}`,
        quantity: Math.floor(1 + Math.random() * 100),
        status: 'In Stock'
      };

      setResult(scannedData);
      setIsScanning(false);
      console.log("Scan complete.");
    }, 2000);
  };

  const cancelScan = () => {
    setIsScanning(false);
    console.log("Scan cancelled.");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <StatusBar />
      
      <header className="bg-white p-4 flex justify-between items-center border-b sticky top-0 z-10">
        <button onClick={() => navigate('/')} className="text-blue-600 font-medium">
          ← Back
        </button>
        <h1 className="text-xl font-bold">Scanner</h1>
        <div style={{ width: '48px' }}></div> 
      </header>

      <main className="flex-1 p-4 pb-24">
        <div className="bg-white rounded-xl p-6 text-center mb-6 shadow-sm border">
          <div className={`relative w-40 h-40 mx-auto mb-4 flex items-center justify-center`}>
            {isScanning && (
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-red-500 animate-pulse"></div>
            )}
            <QrCode className={`w-24 h-24 text-gray-400 transition-colors ${isScanning ? 'text-blue-500' : ''}`} />
          </div>
          
          {isScanning ? (
            <div>
              <h3 className="text-lg font-bold mb-2 text-blue-600">Scanning...</h3>
              <p className="text-gray-500 mb-4">Point the device at a barcode.</p>
              <button
                onClick={cancelScan}
                className="bg-red-500 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 w-full"
              >
                <X size={18} /> Cancel
              </button>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-bold mb-2">Ready to Scan</h3>
              <p className="text-gray-500 mb-4">Press the button below to start.</p>
              <button
                onClick={handleScan}
                className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 w-full"
              >
                <QrCode size={18} /> Start Scanning
              </button>
            </div>
          )}
        </div>

        {result && (
          <div className="bg-white rounded-xl p-4 shadow-sm border animate-fade-in">
            <h3 className="font-bold mb-4 flex items-center gap-2 text-green-600">
              <CheckCircle size={20} />
              Scan Result
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Code:</span>
                <span className="font-mono bg-gray-100 px-2 py-1 rounded">{result.code}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Product:</span>
                <span className="font-semibold text-right">{result.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Location:</span>
                <span className="font-semibold">{result.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Quantity:</span>
                <span className="font-semibold">{result.quantity}</span>
              </div>
               <div className="flex justify-between">
                <span className="text-gray-500">Status:</span>
                <span className="font-semibold text-green-600">{result.status}</span>
              </div>
            </div>
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  );
};

export default Scan;

