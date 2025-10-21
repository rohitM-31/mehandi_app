import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDash = () => {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/protected/admin-dashboard', {
          headers: { Authorization: token },
        });

        setMessage(res.data.message);
      } catch (err) {
        setMessage('Access Denied');
      }
    };

    fetchAdminData();
  }, []);

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>{message}</p>
    </div>
  );
};

export default AdminDash;
