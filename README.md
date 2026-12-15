# WEFI Employee Management System

## Project Overview

The WEFI Employee Management System is a web-based application designed to manage employee records. It will provide CRUD (Create, Read, Update, Delete) functionality through a REST API and a user-friendly React interface.

## Technologies Used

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

### Development Tools
- Visual Studio Code
- Git and GitHub
- Postman

## Project Structure

```text
wefi-employee-management/
├── backend/
├── frontend/
├── README.md
└── .gitignore
```

## Prerequisites

The following software is required:

- Java Development Kit (JDK) 21
- Node.js and npm
- PostgreSQL
- Git
- Visual Studio Code

## Application Features

The application will support:

- Registering new employees.
- Viewing all employees.
- Viewing individual employee details.
- Updating employee information.
- Deleting employee records.

## Backend Setup

Backend installation and execution instructions will be updated as development progresses.

## Frontend Setup

Frontend installation and execution instructions will be updated after the React application is configured.

## Database Configuration

The application uses PostgreSQL. Database connection credentials are configured locally using environment variables and should not be committed to GitHub.

## API Endpoints

The planned REST API endpoints are:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Retrieve all employees |
| GET | `/api/employees/{id}` | Retrieve an employee |
| POST | `/api/employees` | Create an employee |
| PUT | `/api/employees/{id}` | Update an employee |
| DELETE | `/api/employees/{id}` | Delete an employee |

## Author
Cynthia Anyango

Developed as part of the WEFI Technical Assessment.