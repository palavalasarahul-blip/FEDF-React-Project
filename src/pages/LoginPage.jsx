import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * LoginPage Component
 * User authentication and login interface
 * Stores user session in localStorage
 */
const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Email and password are required');
      setIsLoading(false);
      return;
    }

    // Simulate login (in real app, this would be an API call)
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const matchedUser = users.find(
        (user) => user.email === formData.email && user.password === formData.password
      );

      if (matchedUser) {
        const user = {
          id: matchedUser.id,
          email: matchedUser.email,
          fullName: matchedUser.fullName,
          role: matchedUser.role,
          loginTime: new Date().toISOString(),
        };
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', 'mock-token-' + Date.now());
        navigate('/dashboard');
      } else if (users.length === 0 && formData.password.length >= 6) {
        // Fallback demo login when no registered users exist yet
        const user = {
          id: Date.now(),
          email: formData.email,
          role: 'admin',
          loginTime: new Date().toISOString(),
        };
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', 'mock-token-' + Date.now());
        navigate('/dashboard');
      } else {
        setError('Invalid email or password');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0d47a1 0%, #1a73e8 100%)',
    }}>
      <div className="card" style={{ maxWidth: '400px', width: '90%' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ fontSize: '48px', marginBottom: '15px' }}>⏱️</div>
          <h1 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '8px', color: '#202124' }}>
            Timetable Manager
          </h1>
          <p style={{ color: '#5f6368', fontSize: '14px' }}>
            Login to your account to get started
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Error Message */}
          {error && (
            <div className="alert alert.danger" style={{ marginBottom: '20px' }}>
              ❌ {error}
            </div>
          )}

          {/* Email Field */}
          <div className="form-group">
            <label className="form-label">📧 Email Address</label>
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label className="form-label">🔐 Password</label>
            <input
              type="password"
              name="password"
              className="form-input"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Demo Credentials Info */}
          <div className="alert alert.info" style={{ fontSize: '12px', marginBottom: '20px' }}>
            Demo: Use any email and password (6+ characters)
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary btn-block"
            style={{ marginBottom: '15px', padding: '12px 20px' }}
            disabled={isLoading}
          >
            {isLoading ? '⏳ Logging in...' : '🚀 Login'}
          </button>
        </form>

        {/* Footer */}
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <p style={{ fontSize: '14px', color: '#5f6368' }}>
            Don't have an account?{' '}
            <button
              onClick={() => navigate('/register')}
              style={{
                background: 'none',
                border: 'none',
                color: '#1a73e8',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px',
              }}
            >
              Sign up here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
