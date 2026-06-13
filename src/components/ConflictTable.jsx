import React from 'react';
import { useNotifications } from '../context/NotificationContext';

/**
 * ConflictTable Component
 * Displays all detected scheduling conflicts in a table format
 * Allows users to review and resolve conflicts
 */
const ConflictTable = ({ conflicts, onResolveConflict }) => {
  const { removeConflict } = useNotifications();

  const handleResolve = (conflictId) => {
    removeConflict(conflictId);
    if (onResolveConflict) {
      onResolveConflict(conflictId);
    }
  };

  if (!conflicts || conflicts.length === 0) {
    return (
      <div className="alert alert.info">
        ✅ No conflicts detected. The timetable is valid!
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        🚨 Detected Conflicts ({conflicts.length})
      </div>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Description</th>
              <th>Affected Resources</th>
              <th>Time Slot</th>
              <th>Severity</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {conflicts.map((conflict) => (
              <tr key={conflict.id}>
                <td>
                  <span className="badge danger">{conflict.type}</span>
                </td>
                <td>{conflict.message}</td>
                <td>
                  <small>
                    {conflict.teacher && `👨‍🏫 ${conflict.teacher}`}
                    {conflict.teacher && conflict.room && ', '}
                    {conflict.room && `🏫 ${conflict.room}`}
                  </small>
                </td>
                <td>
                  <small>
                    {conflict.timeSlot || 'N/A'}
                  </small>
                </td>
                <td>
                  <span className={`badge ${
                    conflict.severity === 'critical' ? 'danger' :
                    conflict.severity === 'high' ? 'warning' :
                    'primary'
                  }`}>
                    {conflict.severity || 'Normal'}
                  </span>
                </td>
                <td>
                  <button
                    className="table-action-btn delete"
                    onClick={() => handleResolve(conflict.id)}
                  >
                    ✓ Resolve
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ConflictTable;
