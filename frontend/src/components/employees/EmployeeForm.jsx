
import { useState } from 'react';

function EmployeeForm({ employee, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(() => ({
    employeeNumber: employee?.employeeNumber || '',
    fullName: employee?.fullName || '',
    email: employee?.email || '',
    department: employee?.department || '',
    jobTitle: employee?.jobTitle || '',
  }));

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const isEditing = Boolean(employee);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      setSubmitting(true);
      await onSubmit(formData);
    } catch (err) {
      setError(err.message || 'Unable to save employee.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <h3>{isEditing ? 'Edit Employee' : 'Add New Employee'}</h3>
        <p>
          {isEditing
            ? 'Update the employee details below.'
            : "Enter the employee's details below."}
        </p>
      </div>

      {error && (
        <div className="form-error">
          {error}
        </div>
      )}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="employeeNumber">Employee Number</label>
          <input
            id="employeeNumber"
            name="employeeNumber"
            type="text"
            value={formData.employeeNumber}
            onChange={handleChange}
            placeholder="e.g. WEFI001"
            required
            maxLength={50}
          />
        </div>

        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter full name"
            required
            maxLength={150}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@example.com"
            required
            maxLength={150}
          />
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <input
            id="department"
            name="department"
            type="text"
            value={formData.department}
            onChange={handleChange}
            placeholder="e.g. Human Resources"
            required
            maxLength={100}
          />
        </div>

        <div className="form-group full-width">
          <label htmlFor="jobTitle">Job Title</label>
          <input
            id="jobTitle"
            name="jobTitle"
            type="text"
            value={formData.jobTitle}
            onChange={handleChange}
            placeholder="e.g. HR Manager"
            required
            maxLength={100}
          />
        </div>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="primary-button"
          disabled={submitting}
        >
          {submitting
            ? 'Saving...'
            : isEditing
              ? 'Update Employee'
              : 'Save Employee'}
        </button>
      </div>
    </form>
  );
}

export default EmployeeForm;



// - Five employee input fields.
// - Required-field validation.
// - Email format validation through the browser.
// - Maximum field lengths matching the database columns.
// - Submission loading state.
// - Error feedback.
// - Cancel and Save Employee buttons.
