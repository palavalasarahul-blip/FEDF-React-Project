import React from 'react';
import { useNotifications } from '../context/NotificationContext';

/**
 * Notifications Component
 * Display all system notifications and alerts
 * Manage notification preferences and archive
 */
const Notifications = () => {
  const { notifications, removeNotification, clearNotifications } = useNotifications();
  const [filterType, setFilterType] = React.useState('all');

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return '✅';
      case 'warning':
        return '⚠️';
      case 'error':
      case 'danger':
        return '❌';
      case 'info':
        return 'ℹ️';
      default:
        return '📢';
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (filterType === 'all') return true;
    return n.type === filterType;
  });

  const groupedByDate = filteredNotifications.reduce((acc, notif) => {
    const date = new Date(notif.timestamp).toLocaleDateString();
    if (!acc[date]) acc[date] = [];
    acc[date].push(notif);
    return acc;
  }, {});

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '600', color: '#202124', marginBottom: '10px' }}>
            🔔 Notifications
          </h1>
          <p style={{ color: '#5f6368' }}>
            View all system notifications and alerts
          </p>
        </div>
        {notifications.length > 0 && (
          <button
            className="btn btn-danger"
            onClick={clearNotifications}
          >
            🗑️ Clear All
          </button>
        )}
      </div>

      {/* Filter Section */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <div className="card-header">🔽 Filter Notifications</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '10px', padding: '15px 0' }}>
          <button
            onClick={() => setFilterType('all')}
            style={{
              padding: '10px',
              border: '1px solid #dadce0',
              borderRadius: '8px',
              background: filterType === 'all' ? '#1a73e8' : 'white',
              color: filterType === 'all' ? 'white' : '#202124',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            All ({notifications.length})
          </button>
          <button
            onClick={() => setFilterType('success')}
            style={{
              padding: '10px',
              border: '1px solid #dadce0',
              borderRadius: '8px',
              background: filterType === 'success' ? '#34a853' : 'white',
              color: filterType === 'success' ? 'white' : '#202124',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            ✅ Success
          </button>
          <button
            onClick={() => setFilterType('warning')}
            style={{
              padding: '10px',
              border: '1px solid #dadce0',
              borderRadius: '8px',
              background: filterType === 'warning' ? '#fbbc04' : 'white',
              color: filterType === 'warning' ? 'white' : '#202124',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            ⚠️ Warning
          </button>
          <button
            onClick={() => setFilterType('error')}
            style={{
              padding: '10px',
              border: '1px solid #dadce0',
              borderRadius: '8px',
              background: filterType === 'error' ? '#ea4335' : 'white',
              color: filterType === 'error' ? 'white' : '#202124',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            ❌ Error
          </button>
          <button
            onClick={() => setFilterType('info')}
            style={{
              padding: '10px',
              border: '1px solid #dadce0',
              borderRadius: '8px',
              background: filterType === 'info' ? '#1a73e8' : 'white',
              color: filterType === 'info' ? 'white' : '#202124',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            ℹ️ Info
          </button>
        </div>
      </div>

      {/* Notifications Display */}
      {filteredNotifications.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <div className="empty-state-title">No Notifications</div>
          <p>
            {filterType === 'all'
              ? 'You\'re all caught up!'
              : `No ${filterType} notifications yet`}
          </p>
        </div>
      ) : (
        <div>
          {Object.entries(groupedByDate).map(([date, notifs]) => (
            <div key={date} style={{ marginBottom: '30px' }}>
              {/* Date Header */}
              <div style={{
                fontSize: '12px',
                fontWeight: '600',
                color: '#5f6368',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '15px',
                paddingLeft: '15px',
                borderLeft: '3px solid #1a73e8',
              }}>
                📅 {date}
              </div>

              {/* Notifications for this date */}
              <div style={{ display: 'grid', gap: '12px' }}>
                {notifs.map(notif => (
                  <div
                    key={notif.id}
                    className="card"
                    style={{ marginBottom: 0 }}
                  >
                    <div style={{ display: 'flex', gap: '15px' }}>
                      {/* Icon */}
                      <div style={{
                        fontSize: '24px',
                        display: 'flex',
                        alignItems: 'center',
                      }}>
                        {getNotificationIcon(notif.type)}
                      </div>

                      {/* Content */}
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
                          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#202124' }}>
                            {notif.title}
                          </h3>
                          <span className={`badge ${notif.type === 'success' ? 'success' : notif.type === 'warning' ? 'warning' : 'danger'}`}>
                            {notif.type}
                          </span>
                        </div>
                        <p style={{ margin: '5px 0', color: '#5f6368', fontSize: '14px' }}>
                          {notif.message}
                        </p>
                        <div style={{ fontSize: '12px', color: '#9aa0a6', marginTop: '8px' }}>
                          ⏰ {new Date(notif.timestamp).toLocaleString()}
                        </div>
                      </div>

                      {/* Close Button */}
                      <button
                        onClick={() => removeNotification(notif.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          fontSize: '20px',
                          cursor: 'pointer',
                          color: '#dadce0',
                          padding: '5px 10px',
                          transition: 'color 0.3s',
                        }}
                        onMouseEnter={(e) => e.target.style.color = '#202124'}
                        onMouseLeave={(e) => e.target.style.color = '#dadce0'}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Statistics */}
      {notifications.length > 0 && (
        <div className="grid grid-4" style={{ marginTop: '30px' }}>
          <div className="stat-card success">
            <div className="stat-label">✅ Success</div>
            <div className="stat-number">
              {notifications.filter(n => n.type === 'success').length}
            </div>
          </div>
          <div className="stat-card warning">
            <div className="stat-label">⚠️ Warnings</div>
            <div className="stat-number">
              {notifications.filter(n => n.type === 'warning').length}
            </div>
          </div>
          <div className="stat-card danger">
            <div className="stat-label">❌ Errors</div>
            <div className="stat-number">
              {notifications.filter(n => n.type === 'error' || n.type === 'danger').length}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">ℹ️ Info</div>
            <div className="stat-number">
              {notifications.filter(n => n.type === 'info').length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;
