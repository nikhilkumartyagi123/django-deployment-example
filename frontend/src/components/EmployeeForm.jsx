import { useState } from 'react';

const emptyEmployee = {
  firstName: '',
  lastName: '',
  email: '',
  department: '',
  position: '',
  salary: '',
  hireDate: new Date().toISOString().slice(0, 10),
};

function toFormValues(employee) {
  if (!employee) return emptyEmployee;
  return {
    firstName: employee.firstName,
    lastName: employee.lastName,
    email: employee.email,
    department: employee.department,
    position: employee.position,
    salary: String(employee.salary),
    hireDate: employee.hireDate ? employee.hireDate.slice(0, 10) : '',
  };
}

function EmployeeForm({ employee, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(employee));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const isEdit = Boolean(employee);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await onSubmit({
        ...values,
        salary: Number(values.salary),
        hireDate: values.hireDate,
      });
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="employee-form-title">
      <form className="modal" onSubmit={handleSubmit}>
        <h2 id="employee-form-title">{isEdit ? 'Edit Employee' : 'Add Employee'}</h2>
        {error && <p className="error">{error}</p>}
        <div className="form-grid">
          <label>
            First Name
            <input name="firstName" value={values.firstName} onChange={handleChange} required maxLength={100} />
          </label>
          <label>
            Last Name
            <input name="lastName" value={values.lastName} onChange={handleChange} required maxLength={100} />
          </label>
          <label className="full">
            Email
            <input type="email" name="email" value={values.email} onChange={handleChange} required maxLength={200} />
          </label>
          <label>
            Department
            <input name="department" value={values.department} onChange={handleChange} required maxLength={100} />
          </label>
          <label>
            Position
            <input name="position" value={values.position} onChange={handleChange} required maxLength={100} />
          </label>
          <label>
            Salary
            <input
              type="number"
              name="salary"
              value={values.salary}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
            />
          </label>
          <label>
            Hire Date
            <input type="date" name="hireDate" value={values.hireDate} onChange={handleChange} required />
          </label>
        </div>
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={onCancel} disabled={submitting}>
            Cancel
          </button>
          <button type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Employee'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EmployeeForm;
