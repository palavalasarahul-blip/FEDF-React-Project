import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  if (!user) {
    return (
      <div className="page-card" style={{ maxWidth: '500px', margin: '0 auto', padding: '30px' }}>
        <h2 style={{ marginBottom: '20px' }}>Profile</h2>
        <p>No logged in user found. Please login again.</p>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/login')}
          style={{ marginTop: '20px' }}
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="page-card" style={{ maxWidth: '700px', margin: '0 auto', padding: '30px' }}>
      <h2 style={{ marginBottom: '10px' }}>👤 My Profile</h2>
      <p style={{ marginBottom: '30px', color: '#5f6368' }}>
        Review the current logged-in user details and session info.
      </p>

      <div className="profile-grid" style={{ display: 'grid', gap: '20px' }}>
        <div className="profile-card" style={{ padding: '20px', borderRadius: '12px', background: '#fff', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
          <h3 style={{ marginBottom: '10px' }}>Name</h3>
          <p>{user.fullName || 'N/A'}</p>
        </div>

        <div className="profile-card" style={{ padding: '20px', borderRadius: '12px', background: '#fff', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
          <h3 style={{ marginBottom: '10px' }}>Email</h3>
          <p>{user.email}</p>
        </div>

        <div className="profile-card" style={{ padding: '20px', borderRadius: '12px', background: '#fff', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
          <h3 style={{ marginBottom: '10px' }}>Role</h3>
          <p>{user.role || 'User'}</p>
        </div>

        <div className="profile-card" style={{ padding: '20px', borderRadius: '12px', background: '#fff', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
          <h3 style={{ marginBottom: '10px' }}>Login Time</h3>
          <p>{user.loginTime ? new Date(user.loginTime).toLocaleString() : 'N/A'}</p>
        </div>
      </div>

      <div style={{ marginTop: '30px' }}>
        <button
          className="btn btn-secondary"
          style={{ marginRight: '12px' }}
          onClick={() => navigate('/dashboard')}
        >
          Back to Dashboard
        </button>
        <button
          className="btn btn-primary"
          onClick={() => {
            localStorage.removeItem('user');
            localStorage.removeItem('token');
            window.location.href = '/login';
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
