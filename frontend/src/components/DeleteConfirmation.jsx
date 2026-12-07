import { useState } from 'react';

function DeleteConfirmation({ employee, onConfirm, onCancel }) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const handleConfirm = async () => {
    setDeleting(true);
    setError('');
    try {
      await onConfirm();
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  };

  return (
    <div className="modal-backdrop" role="alertdialog" aria-modal="true" aria-labelledby="delete-title">
      <div className="modal small">
        <h2 id="delete-title">Delete Employee</h2>
        {error && <p className="error">{error}</p>}
        <p>
          Are you sure you want to delete{' '}
          <strong>
            {employee.firstName} {employee.lastName}
          </strong>
          ? This cannot be undone.
        </p>
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={onCancel} disabled={deleting}>
            Cancel
          </button>
          <button type="button" className="danger" onClick={handleConfirm} disabled={deleting}>
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmation;
