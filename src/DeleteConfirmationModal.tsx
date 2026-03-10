import React from 'react';
import { X } from 'lucide-react';
import './DeleteConfirmationModal.css';

interface DeleteConfirmationModalProps {
  onConfirm: () => void;
  onCancel: () => void;
  title?: string;
}

export const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({ 
  onConfirm, 
  onCancel, 
  title = "Are you sure you want to delete this event?" 
}) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content delete-modal">
        <div className="modal-header">
          <h2>Confirm Delete</h2>
          <button type="button" onClick={onCancel} className="icon-btn close-btn">
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">
          <p>{title}</p>
          <p className="text-muted">This action cannot be undone.</p>
        </div>
        <div className="modal-footer">
          <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
          <button type="button" className="delete-btn" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
};
