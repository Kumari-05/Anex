import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

const DeleteDialog = ({ isOpen, onClose, onConfirm, employeeName }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{
              backgroundColor: '#FEE2E2',
              color: 'var(--danger)',
              padding: '0.75rem',
              borderRadius: 'var(--radius-full)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <AlertTriangle size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0, color: 'var(--text-main)' }}>Delete Employee</h3>
              <p style={{ margin: '0.25rem 0 0', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                Are you sure you want to remove <strong>{employeeName}</strong>?
              </p>
            </div>
          </div>
          <button onClick={onClose} className="btn-icon" style={{ color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>
        
        <div style={{
          backgroundColor: '#F9FAFB',
          padding: '1rem',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1.5rem',
          fontSize: '0.875rem',
          color: 'var(--text-muted)',
          border: '1px solid var(--border)'
        }}>
          This action cannot be undone. This will permanently delete the employee record from the system.
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <button onClick={onClose} className="btn btn-outline">Cancel</button>
          <button onClick={onConfirm} className="btn btn-danger">Delete Employee</button>
        </div>
      </div>
    </div>
  );
};

export default DeleteDialog;
