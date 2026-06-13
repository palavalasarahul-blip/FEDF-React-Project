import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * RegisterPage Component
 * User registration interface
 * Creates new user account and stores in localStorage
 */
const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'admin',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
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

    // Validation
    if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('All fields are required');
      setIsLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setIsLoading(false);
      return;
    }

    // Simulate registration
    setTimeout(() => {
      // Get existing users
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      // Check if user already exists
      if (users.some(u => u.email === formData.email)) {
        setError('Email already registered');
        setIsLoading(false);
        return;
      }

      // Create new user
      const newUser = {
        id: Date.now(),
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password, // In real app, this should be hashed
        role: formData.role,
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem(
        'user',
        JSON.stringify({
          id: newUser.id,
          fullName: newUser.fullName,
          email: newUser.email,
          role: newUser.role,
          loginTime: new Date().toISOString(),
        })
      );
      localStorage.setItem('token', 'mock-token-' + Date.now());

      setSuccess('Registration successful! Logging you in...');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1200);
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
      <div className="card" style={{ maxWidth: '450px', width: '90%' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ fontSize: '48px', marginBottom: '15px' }}>⏱️</div>
          <h1 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '8px', color: '#202124' }}>
            Create Account
          </h1>
          <p style={{ color: '#5f6368', fontSize: '14px' }}>
            Register to access the timetable management system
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

          {/* Success Message */}
          {success && (
            <div className="alert alert.success" style={{ marginBottom: '20px' }}>
              ✅ {success}
            </div>
          )}

          {/* Full Name Field */}
          <div className="form-group">
            <label className="form-label">👤 Full Name</label>
            <input
              type="text"
              name="fullName"
              className="form-input"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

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

          {/* Role Field */}
          <div className="form-group">
            <label className="form-label">👔 Role</label>
            <select
              name="role"
              className="form-select"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="admin">Admin (Full Access)</option>
              <option value="coordinator">Coordinator (Management)</option>
              <option value="viewer">Viewer (View Only)</option>
            </select>
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label className="form-label">🔐 Password</label>
            <input
              type="password"
              name="password"
              className="form-input"
              placeholder="Enter password (min 6 characters)"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Confirm Password Field */}
          <div className="form-group">
            <label className="form-label">🔐 Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              className="form-input"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary btn-block"
            style={{ marginBottom: '15px', padding: '12px 20px' }}
            disabled={isLoading}
          >
            {isLoading ? '⏳ Creating account...' : '✨ Create Account'}
          </button>
        </form>

        {/* Footer */}
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <p style={{ fontSize: '14px', color: '#5f6368' }}>
            Already have an account?{' '}
            <button
              onClick={() => navigate('/login')}
              style={{
                background: 'none',
                border: 'none',
                color: '#1a73e8',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px',
              }}
            >
              Login here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
