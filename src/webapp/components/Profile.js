// src/webapp/components/Profile.js
import React from 'react';
import { useAuth } from '../../common/context/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">User Profile</h1>
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <p className="text-lg">Username: <span className="font-semibold">{user?.username}</span></p>
        <p className="text-lg">Role: <span className="font-semibold">{user?.role}</span></p>
      </div>
    </div>
  );
};

export default Profile;


// // src/webapp/components/Profile.js
// import React from 'react';
// import { useAuth } from '../../common/context/AuthContext';

// const Profile = () => {
//   const { user } = useAuth();
//   return <div>WebApp Profile Page for {user?.username}</div>;
// };

// export default Profile;