# WEFI Employee Management System

## 1. Project Overview

The WEFI Employee Management System is a web-based application developed to simplify employee record management.

The application provides a React frontend, a Spring Boot REST API and a PostgreSQL database. It allows administrators to create, view, update and delete employee records through an interactive interface.

## 2. Technologies Used

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Maven
- PostgreSQL

### Frontend
- React
- JavaScript
- Vite
- HTML5
- CSS3

### Development Tools
- Visual Studio Code
- Git and GitHub
- Postman
- npm

## 3. Application Features

### Dashboard
- Displays the total number of employees.
- Displays the number of departments.
- Shows the system status.
- Provides an overview of employee records.
- Refreshes employee statistics when returning to the dashboard.

### Employee Management
- Register new employees.
- View all employees in an employee directory.
- Edit existing employee information.
- Delete employee records with a confirmation prompt.
- Display success and error messages.
- Validate required form fields.

### Employee Information
Each employee record contains:
- Employee Number
- Full Name
- Email Address
- Department
- Job Title

## 4. Project Structure

```text
wefi-employee-management/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── config/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## 5. Prerequisites

Install the following software before running the application:

- Java Development Kit (JDK) 21
- Node.js and npm
- PostgreSQL
- Git
- Visual Studio Code (recommended)

## 6. Database Configuration

The application uses PostgreSQL.

Create a database named:

```sql
CREATE DATABASE wefi_employee_db;
```

Connect to the database and create the employees table:

```sql
CREATE TABLE employees (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    employee_number VARCHAR(50) NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    department VARCHAR(100) NOT NULL,
    job_title VARCHAR(100) NOT NULL
);
```

### Database Credentials

The backend database connection is configured in `backend/src/main/resources/application.properties`.

The application reads database credentials from environment variables:

- `DB_USERNAME` – PostgreSQL username (defaults to `postgres`).
- `DB_PASSWORD` – PostgreSQL password.

Database credentials should remain local and must not be committed to GitHub.

## 7. Running the Backend

Open a terminal and navigate to the backend directory:

```cmd
cd backend
```

Set the database password in the terminal:

```cmd
set DB_PASSWORD=your_postgresql_password
```

Start the Spring Boot application:

```cmd
mvnw.cmd spring-boot:run
```

The backend API will be available at:

`http://localhost:8080`

Keep the backend terminal running while using the application.

## 8. Running the Frontend

Open a second terminal and navigate to the frontend directory:

```cmd
cd frontend
```

Install the frontend dependencies:

```cmd
npm.cmd install
```

Start the Vite development server:

```cmd
npm.cmd run dev
```

Open the application in your browser:

`http://localhost:5173`

## 9. REST API Endpoints

The backend exposes the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Retrieve all employees |
| GET | `/api/employees/{id}` | Retrieve an employee by ID |
| POST | `/api/employees` | Register a new employee |
| PUT | `/api/employees/{id}` | Update an existing employee |
| DELETE | `/api/employees/{id}` | Delete an employee |

### Example Employee JSON

The following JSON structure is used when creating or updating an employee:

```json
{
  "employeeNumber": "WEFI001",
  "fullName": "John Doe",
  "email": "john.doe@example.com",
  "department": "Human Resources",
  "jobTitle": "HR Manager"
}
```

## 10. Running Quality Checks

### Backend Tests

From the backend directory:

```cmd
mvnw.cmd clean install
```

### Frontend Linting

From the frontend directory:

```cmd
npm.cmd run lint
```

### Frontend Production Build

```cmd
npm.cmd run build
```

## 11. Version Control

Git is used for version control, and GitHub hosts the project repository.

Repository: https://github.com/Cynthia-Anyango/wefi-employee-management

## 12. Author

**Cynthia Anyango**

Developed as part of the WEFI Technical Assessment.
