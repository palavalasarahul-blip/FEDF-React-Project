import React, { createContext, useState, useCallback } from 'react';

// Create the notification context
export const NotificationContext = createContext();

/**
 * NotificationProvider Component
 * Manages global notifications, warnings, and alerts using Context API
 * Stores data in localStorage for persistence
 */
export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState(() => {
    // Initialize from localStorage
    const saved = localStorage.getItem('notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const [conflicts, setConflicts] = useState(() => {
    const saved = localStorage.getItem('conflicts');
    return saved ? JSON.parse(saved) : [];
  });

  const [warnings, setWarnings] = useState(() => {
    const saved = localStorage.getItem('warnings');
    return saved ? JSON.parse(saved) : [];
  });

  // Add a notification
  const addNotification = useCallback((notification) => {
    const id = Date.now();
    const newNotification = {
      id,
      timestamp: new Date().toISOString(),
      ...notification,
    };

    setNotifications((prev) => {
      const updated = [newNotification, ...prev];
      localStorage.setItem('notifications', JSON.stringify(updated));
      return updated;
    });

    return id;
  }, []);

  // Remove a notification
  const removeNotification = useCallback((id) => {
    setNotifications((prev) => {
      const updated = prev.filter((notif) => notif.id !== id);
      localStorage.setItem('notifications', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Clear all notifications
  const clearNotifications = useCallback(() => {
    setNotifications([]);
    localStorage.setItem('notifications', JSON.stringify([]));
  }, []);

  // Add a conflict
  const addConflict = useCallback((conflict) => {
    const id = Date.now();
    const newConflict = {
      id,
      timestamp: new Date().toISOString(),
      ...conflict,
    };

    setConflicts((prev) => {
      const updated = [...prev, newConflict];
      localStorage.setItem('conflicts', JSON.stringify(updated));
      return updated;
    });

    // Also add as warning notification
    addNotification({
      type: 'warning',
      title: 'Scheduling Conflict Detected',
      message: conflict.message || 'There is a conflict in the timetable',
    });

    return id;
  }, [addNotification]);

  // Remove a conflict
  const removeConflict = useCallback((id) => {
    setConflicts((prev) => {
      const updated = prev.filter((conflict) => conflict.id !== id);
      localStorage.setItem('conflicts', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Clear all conflicts
  const clearConflicts = useCallback(() => {
    setConflicts([]);
    localStorage.setItem('conflicts', JSON.stringify([]));
  }, []);

  // Add a warning
  const addWarning = useCallback((warning) => {
    const id = Date.now();
    const newWarning = {
      id,
      timestamp: new Date().toISOString(),
      ...warning,
    };

    setWarnings((prev) => {
      const updated = [...prev, newWarning];
      localStorage.setItem('warnings', JSON.stringify(updated));
      return updated;
    });

    return id;
  }, []);

  // Remove a warning
  const removeWarning = useCallback((id) => {
    setWarnings((prev) => {
      const updated = prev.filter((warning) => warning.id !== id);
      localStorage.setItem('warnings', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Clear all warnings
  const clearWarnings = useCallback(() => {
    setWarnings([]);
    localStorage.setItem('warnings', JSON.stringify([]));
  }, []);

  const value = {
    // Notifications
    notifications,
    addNotification,
    removeNotification,
    clearNotifications,
    // Conflicts
    conflicts,
    addConflict,
    removeConflict,
    clearConflicts,
    // Warnings
    warnings,
    addWarning,
    removeWarning,
    clearWarnings,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

/**
 * Custom hook to use notification context
 */
export const useNotifications = () => {
  const context = React.useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};
