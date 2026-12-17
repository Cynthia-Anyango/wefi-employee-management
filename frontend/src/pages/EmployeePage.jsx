
import { useCallback, useEffect, useState } from 'react';
import {
  getEmployees,
  createEmployee,
} from '../services/employeeService';
import EmployeeForm from '../components/employees/EmployeeForm';

function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState('');

  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getEmployees();
      setEmployees(data);
    } catch (err) {
      setError(err.message || 'Unable to load employees.');
    } finally {
      setLoading(false);
    }
  }, []);

 useEffect(() => {
  const loadEmployees = async () => {
    await fetchEmployees();
  };

  loadEmployees();
}, [fetchEmployees]);

  const handleCreateEmployee = async (employeeData) => {
    try {
      await createEmployee(employeeData);

      setShowForm(false);
      setSuccess('Employee added successfully.');

      await fetchEmployees();
    } catch (err) {
  throw new Error('Unable to create employee.', { cause: err });
}
  };

  return (
    <section className="content-card">
      <div className="card-heading">
        <div>
          <h3>Employee Directory</h3>
          <p>View and manage your organisation's employees.</p>
        </div>

        {!showForm && (
          <button
            className="primary-button"
            onClick={() => {
              setSuccess('');
              setShowForm(true);
            }}
          >
            + Add Employee
          </button>
        )}
      </div>

      {success && (
        <div className="form-success">
          {success}
        </div>
      )}

      {showForm && (
        <EmployeeForm
          onSubmit={handleCreateEmployee}
          onCancel={() => setShowForm(false)}
        />
      )}

      {!showForm && loading && (
        <div className="directory-message">
          Loading employee records...
        </div>
      )}

      {!showForm && !loading && error && (
        <div className="directory-message error-message">
          {error}
        </div>
      )}

      {!showForm && !loading && !error && employees.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">♙</div>
          <h4>No employees found</h4>
          <p>
            There are currently no employee records.
            Add an employee to get started.
          </p>
        </div>
      )}

      {!showForm && !loading && !error && employees.length > 0 && (
        <div className="table-container">
          <table className="employee-table">
            <thead>
              <tr>
                <th>Employee No.</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Job Title</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.employeeNumber}</td>
                  <td>{employee.fullName}</td>
                  <td>{employee.email}</td>
                  <td>{employee.department}</td>
                  <td>{employee.jobTitle}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!showForm && !loading && !error && employees.length > 0 && (
        <p className="employee-count">
          Showing {employees.length} employee(s)
        </p>
      )}
    </section>
  );
}

export default EmployeesPage;


// - Calls  existing getEmployees() API service.
// - Retrieves employee records from Spring Boot.
// - Displays a loading message while waiting.
// - Displays an error if the API request fails.
// - Displays an empty state if the database has no employees.
// - Displays a table when employee records are available.