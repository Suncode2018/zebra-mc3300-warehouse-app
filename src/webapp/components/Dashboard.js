// src/webapp/components/Dashboard.js
import React from 'react';
import { useAuth } from '../../common/context/AuthContext';
import { CheckCircle, Clock, PackagePlus } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
      <p className="text-gray-600 mb-8">Welcome back, {user?.username || 'User'}!</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-full"><CheckCircle className="w-6 h-6 text-green-600" /></div>
            <div className="ml-4"><p className="text-gray-500">Completed Tasks</p><p className="text-2xl font-bold text-gray-800">127</p></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="bg-yellow-100 p-3 rounded-full"><Clock className="w-6 h-6 text-yellow-600" /></div>
            <div className="ml-4"><p className="text-gray-500">Pending Items</p><p className="text-2xl font-bold text-gray-800">23</p></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-full"><PackagePlus className="w-6 h-6 text-blue-600" /></div>
            <div className="ml-4"><p className="text-gray-500">New Shipments</p><p className="text-2xl font-bold text-gray-800">8</p></div>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <p className="text-gray-500">Activity table or chart will be displayed here...</p>
      </div>
    </div>
  );
};

export default Dashboard;

// // src/webapp/components/Dashboard.js
// import React from 'react';
// import { useAuth } from '../../common/context/AuthContext';
// import { CheckCircle, Clock, PackagePlus } from 'lucide-react';

// const Dashboard = () => {
//   const { user } = useAuth();

//   return (
//     <div>
//       <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
//       <p className="text-gray-600 mb-8">Welcome back, {user?.username || 'User'}!</p>

//       {/* Stat Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
//         <div className="bg-white p-6 rounded-lg shadow-sm border">
//           <div className="flex items-center">
//             <div className="bg-green-100 p-3 rounded-full">
//               <CheckCircle className="w-6 h-6 text-green-600" />
//             </div>
//             <div className="ml-4">
//               <p className="text-gray-500">Completed Tasks</p>
//               <p className="text-2xl font-bold text-gray-800">127</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white p-6 rounded-lg shadow-sm border">
//           <div className="flex items-center">
//             <div className="bg-yellow-100 p-3 rounded-full">
//               <Clock className="w-6 h-6 text-yellow-600" />
//             </div>
//             <div className="ml-4">
//               <p className="text-gray-500">Pending Items</p>
//               <p className="text-2xl font-bold text-gray-800">23</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white p-6 rounded-lg shadow-sm border">
//           <div className="flex items-center">
//             <div className="bg-blue-100 p-3 rounded-full">
//               <PackagePlus className="w-6 h-6 text-blue-600" />
//             </div>
//             <div className="ml-4">
//               <p className="text-gray-500">New Shipments</p>
//               <p className="text-2xl font-bold text-gray-800">8</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Placeholder for future content */}
//       <div className="bg-white p-6 rounded-lg shadow-sm border">
//         <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
//         <p className="text-gray-500">Activity table will be displayed here...</p>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;