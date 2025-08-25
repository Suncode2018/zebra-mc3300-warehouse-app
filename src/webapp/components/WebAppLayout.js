// src/webapp/components/WebAppLayout.js
import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const WebAppLayout = () => {
  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet /> 
          </div>
        </div>
      </main>
    </div>
  );
};

export default WebAppLayout;

// // src/webapp/components/WebAppLayout.js
// import React from 'react';
// import { Outlet } from 'react-router-dom';
// import Sidebar from './Sidebar';

// const WebAppLayout = () => {
//   return (
//     <div className="flex h-screen bg-gray-100 font-sans">
//       <Sidebar />
//       <main className="flex-1 flex flex-col overflow-hidden">
//         {/* Header สามารถเพิ่มได้ที่นี่ถ้าต้องการ */}
//         <div className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-8">
//           {/* Outlet คือตำแหน่งที่ Component ของแต่ละ Route จะถูก Render */}
//           <Outlet /> 
//         </div>
//       </main>
//     </div>
//   );
// };

// export default WebAppLayout;