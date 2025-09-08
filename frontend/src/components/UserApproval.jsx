// frontend/src/components/UserApproval.jsx

import { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/UserApproval.css';

const UserApproval = () => {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/pending-users', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setUsers(res.data);
      } catch (err) {
        console.error('Error fetching users:', err);
      }
    };
    fetchUsers();
  }, []);

  const promoteUser = async (userId) => {
    try {
      await axios.patch(`http://localhost:5000/api/admin/promote/${userId}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('User promoted to admin!');
      setUsers(users.filter(user => user._id !== userId));
    } catch (err) {
      console.error('Error promoting user:', err);
      alert('Failed to promote user.');
    }
  };

  return (
    <div className='user-approval-container'>
      <h2>Pending User Approval</h2>
      {users.length === 0 ? (
        <p>No users waiting for approval.</p>
      ) : (
        <ul>
          {users.map(user => (
            <li key={user._id}>
              {user.name} ({user.email})
              <button onClick={() => promoteUser(user._id)} style={{ marginLeft: '1rem' }}>
                Promote to Admin
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserApproval;
