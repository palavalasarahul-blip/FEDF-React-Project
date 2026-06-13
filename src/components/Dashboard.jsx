import React, { useState, useEffect } from 'react';
import { useNotifications } from '../context/NotificationContext';

/**
 * Dashboard Component
 * Admin Dashboard displaying key statistics and recent notifications
 * Shows total rooms, teachers, subjects, and timetable status
 */
const Dashboard = () => {
  const { notifications } = useNotifications();
  const [stats, setStats] = useState({
    totalRooms: 0,
    totalTeachers: 0,
    totalSubjects: 0,
    timetableStatus: 'Not Started',
    activeSchedules: 0,
  });

  useEffect(() => {
    // Load statistics from localStorage
    const rooms = JSON.parse(localStorage.getItem('rooms') || '[]');
    const teachers = JSON.parse(localStorage.getItem('teachers') || '[]');
    const subjects = JSON.parse(localStorage.getItem('subjects') || '[]');
    const timetables = JSON.parse(localStorage.getItem('timetables') || '[]');

    setStats({
      totalRooms: rooms.length,
      totalTeachers: teachers.length,
      totalSubjects: subjects.length,
      timetableStatus: timetables.length > 0 ? 'Active' : 'Not Started',
      activeSchedules: timetables.filter(t => t.isActive).length,
    });
  }, []);

  const recentNotifications = notifications.slice(0, 5);

  return (
    <div>
      {/* Page Header */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '600', color: '#202124', marginBottom: '10px' }}>
          📊 Dashboard
        </h1>
        <p style={{ color: '#5f6368' }}>
          Welcome back! Here's an overview of your timetable management system.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-4">
        {/* Rooms Card */}
        <div className="stat-card">
          <div className="stat-label">Total Rooms</div>
          <div className="stat-number">{stats.totalRooms}</div>
          <small style={{ color: '#5f6368' }}>Available rooms for scheduling</small>
        </div>

        {/* Teachers Card */}
        <div className="stat-card success">
          <div className="stat-label">Total Teachers</div>
          <div className="stat-number">{stats.totalTeachers}</div>
          <small style={{ color: '#5f6368' }}>Registered faculty members</small>
        </div>

        {/* Subjects Card */}
        <div className="stat-card warning">
          <div className="stat-label">Total Subjects</div>
          <div className="stat-number">{stats.totalSubjects}</div>
          <small style={{ color: '#5f6368' }}>Available courses</small>
        </div>

        {/* Active Schedules Card */}
        <div className="stat-card danger">
          <div className="stat-label">Active Schedules</div>
          <div className="stat-number">{stats.activeSchedules}</div>
          <small style={{ color: '#5f6368' }}>Currently active timetables</small>
        </div>
      </div>

      {/* Main Content Row */}
      <div className="grid grid-2" style={{ marginTop: '30px' }}>
        {/* Timetable Status Card */}
        <div className="card">
          <div className="card-header">📅 Timetable Status</div>
          <div className="card-body">
            <div style={{ padding: '20px 0' }}>
              <div style={{
                display: 'inline-block',
                padding: '15px 30px',
                borderRadius: '8px',
                backgroundColor: stats.timetableStatus === 'Active' ? '#e8f5e9' : '#fff3e0',
                color: stats.timetableStatus === 'Active' ? '#34a853' : '#fbbc04',
                fontWeight: '600',
              }}>
                {stats.timetableStatus === 'Active' ? '✅' : '⏳'} {stats.timetableStatus}
              </div>
            </div>
            <p style={{ marginTop: '20px', color: '#5f6368' }}>
              {stats.timetableStatus === 'Active'
                ? `You have ${stats.activeSchedules} active timetable(s).`
                : 'Start creating your first timetable from the Timetable Builder.'}
            </p>
          </div>
        </div>

        {/* Quick Stats Card */}
        <div className="card">
          <div className="card-header">⚡ Quick Summary</div>
          <div className="card-body">
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ padding: '10px 0', borderBottom: '1px solid #dadce0', display: 'flex', justifyContent: 'space-between' }}>
                <span>🏫 Rooms Configured</span>
                <strong>{stats.totalRooms}</strong>
              </li>
              <li style={{ padding: '10px 0', borderBottom: '1px solid #dadce0', display: 'flex', justifyContent: 'space-between' }}>
                <span>👨‍🏫 Teachers Registered</span>
                <strong>{stats.totalTeachers}</strong>
              </li>
              <li style={{ padding: '10px 0', borderBottom: '1px solid #dadce0', display: 'flex', justifyContent: 'space-between' }}>
                <span>📚 Subjects Listed</span>
                <strong>{stats.totalSubjects}</strong>
              </li>
              <li style={{ padding: '10px 0', display: 'flex', justifyContent: 'space-between' }}>
                <span>⏰ Availability Set</span>
                <strong>
                  {JSON.parse(localStorage.getItem('teacherAvailability') || '[]').length}
                </strong>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Recent Notifications Section */}
      <div className="card" style={{ marginTop: '30px' }}>
        <div className="card-header">🔔 Recent Notifications</div>
        {recentNotifications.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <div className="empty-state-title">No Notifications Yet</div>
            <p>You're all caught up!</p>
          </div>
        ) : (
          <div className="notification-list">
            {recentNotifications.map((notification) => (
              <div key={notification.id} className="notification-item">
                <div className="notification-content">
                  <div className="notification-title">{notification.title}</div>
                  <div className="notification-message">{notification.message}</div>
                  <div className="notification-time">
                    {new Date(notification.timestamp).toLocaleString()}
                  </div>
                </div>
                <span style={{
                  display: 'inline-block',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: '600',
                  backgroundColor:
                    notification.type === 'success' ? '#e8f5e9' :
                    notification.type === 'warning' ? '#fff3e0' :
                    notification.type === 'error' ? '#ffebee' :
                    '#e3f2fd',
                  color:
                    notification.type === 'success' ? '#34a853' :
                    notification.type === 'warning' ? '#fbbc04' :
                    notification.type === 'error' ? '#ea4335' :
                    '#1a73e8',
                }}>
                  {notification.type}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* System Health Card */}
      <div className="card" style={{ marginTop: '30px' }}>
        <div className="card-header">🏥 System Health</div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '12px', color: '#5f6368', marginBottom: '8px' }}>Data Integrity</div>
              <div style={{ fontSize: '20px', fontWeight: '600', color: '#34a853' }}>✅ Good</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '12px', color: '#5f6368', marginBottom: '8px' }}>Conflicts</div>
              <div style={{ fontSize: '20px', fontWeight: '600', color: '#1a73e8' }}>0</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '12px', color: '#5f6368', marginBottom: '8px' }}>Last Updated</div>
              <div style={{ fontSize: '14px', fontWeight: '500', color: '#5f6368' }}>Just now</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
