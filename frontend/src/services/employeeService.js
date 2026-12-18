
// local backend address.
// const API_BASE_URL = 'http://localhost:8080/api/employees';

const API_BASE_URL =
  `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'}/api/employees`;
// Fetch all employees
export const getEmployees = async () => {
  const response = await fetch(API_BASE_URL);

  if (!response.ok) {
    throw new Error('Failed to fetch employees.');
  }

  return response.json();
};

// Fetch one employee by ID
export const getEmployeeById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/${id}`);

  if (!response.ok) {
    throw new Error('Failed to fetch employee.');
  }

  return response.json();
};

// Create a new employee
export const createEmployee = async (employee) => {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(employee),
  });

  if (!response.ok) {
    throw new Error('Failed to create employee.');
  }

  return response.json();
};

// Update an existing employee
export const updateEmployee = async (id, employee) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(employee),
  });

  if (!response.ok) {
    throw new Error('Failed to update employee.');
  }

  return response.json();
};

// Delete an employee
export const deleteEmployee = async (id) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete employee.');
  }
};
