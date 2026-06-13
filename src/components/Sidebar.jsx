import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Sidebar Navigation Component
 * Provides navigation menu for all application modules
 * Displays active state based on current route
 */
const Sidebar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path) => {
    return location.pathname === path;
  };

  const menuItems = [
    {
      label: 'Profile',
      path: '/profile',
      icon: '👤',
      section: 'Main',
    },
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: '📊',
      section: 'Main',
    },
    {
      label: 'Student Dashboard',
      path: '/student-dashboard',
      icon: '👨‍🎓',
      section: 'Main',
    },
    {
      label: 'Room Management',
      path: '/room-management',
      icon: '🏫',
      section: 'Management',
    },
    {
      label: 'Teacher Management',
      path: '/teacher-management',
      icon: '👨‍🏫',
      section: 'Management',
    },
    {
      label: 'Subject Management',
      path: '/subject-management',
      icon: '📚',
      section: 'Management',
    },
    {
      label: 'Teacher Availability',
      path: '/teacher-availability',
      icon: '⏰',
      section: 'Scheduling',
    },
    {
      label: 'Timetable Builder',
      path: '/timetable-builder',
      icon: '📅',
      section: 'Scheduling',
    },
    {
      label: 'Reports',
      path: '/reports',
      icon: '📈',
      section: 'Analytics',
    },
    {
      label: 'Notifications',
      path: '/notifications',
      icon: '🔔',
      section: 'System',
    },
  ];

  // Group items by section
  const groupedItems = menuItems.reduce((acc, item) => {
    if (!acc[item.section]) {
      acc[item.section] = [];
    }
    acc[item.section].push(item);
    return acc;
  }, {});

  const sectionOrder = ['Main', 'Management', 'Scheduling', 'Analytics', 'System'];

  return (
    <div className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      {/* Mobile Toggle Button */}
      <div style={{ display: 'none', marginBottom: '20px' }} className="mobile-menu-toggle">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '24px',
            cursor: 'pointer',
          }}
        >
          ✕
        </button>
      </div>

      {/* Sidebar Header */}
      <div className="sidebar-header">
        <span className="sidebar-logo">⏱️</span>
        <div>
          <div className="sidebar-title">Timetable System</div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav>
        {sectionOrder.map((section) => {
          const items = groupedItems[section];
          if (!items) return null;

          return (
            <div key={section}>
              {section !== 'Main' && <div className="sidebar-separator"></div>}
              {section !== 'Main' && (
                <div className="sidebar-section-title">{section}</div>
              )}

              <ul className="sidebar-menu">
                {items.map((item) => (
                  <li key={item.path} className="sidebar-menu-item">
                    <Link
                      to={item.path}
                      className={`sidebar-menu-link ${
                        isActive(item.path) ? 'active' : ''
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="sidebar-menu-icon">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <button
          className="btn btn-secondary btn-small btn-block"
          style={{ marginTop: '10px' }}
          onClick={() => {
            localStorage.removeItem('user');
            localStorage.removeItem('token');
            window.location.href = '/login';
          }}
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
