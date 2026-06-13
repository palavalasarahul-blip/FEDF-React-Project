import React from 'react';

/**
 * WarningModal Component
 * Displays warnings and alerts to users in a modal dialog
 * Can be used for various warning scenarios
 */
const WarningModal = ({ isOpen, title, message, onClose, onConfirm, confirmText = 'OK' }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal warning-modal">
        <div className="modal-header">
          <h2 className="modal-title">⚠️ {title}</h2>
          <button className="modal-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="modal-body">
          <p>{message}</p>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-warning" onClick={onConfirm || onClose}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WarningModal;
