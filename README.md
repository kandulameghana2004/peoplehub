# PeopleHub – Employee Management System

## Project Overview

PeopleHub is a full-stack web-based Employee Management System designed to simplify employee record management. It provides a secure platform where administrators can manage employee information, while candidates can access their personal account dashboard.

The application includes role-based authentication, employee CRUD operations, database integration, and a responsive user interface.

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- SQLite

### Security
- Session-based authentication
- bcrypt password hashing
- Role-based access control

## Features

### 1. User Authentication
- User registration and login.
- Secure password hashing.
- Session-based authentication.
- Logout functionality.

### 2. Role-Based Access
- Separate Admin and Candidate dashboards.
- Automatic dashboard redirection based on user role.
- Admin-only access to employee management operations.
- Candidate access restrictions.

### 3. Employee Management
- Add new employee records.
- View all employee records.
- View individual employee details.
- Update employee information.
- Delete employee records.

### 4. Additional Features
- Search employee records.
- Sort employee information.
- SQLite database integration.
- Responsive user interface.

## Project Structure

```text
peoplehub/
│
├── backend/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── authcontroller.js
│   │   └── employeecontroller.js
│   │
│   ├── database/
│   │   └── schema.sql
│   │
│   ├── middleware/
│   │   └── authmiddleware.js
│   │
│   ├── routes/
│   │   ├── authroutes.js
│   │   └── employeeroutes.js
│   │
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   ├── peoplehub.db
│   ├── test-db.js
│   └── server.js
│
├── frontend/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── auth.js
│   │   ├── candidate-dashboard.js
│   │   ├── dashboard.js
│   │   ├── edit-employee.js
│   │   ├── employee-form.js
│   │   └── employee.js
│   │
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── candidate-dashboard.html
│   ├── add-employee.html
│   └── edit-employees.html
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- Visual Studio Code
- VS Code Live Server extension

### 1. Clone the Repository

```bash
git clone https://github.com/kandulameghana2004/peoplehub.git
```

### 2. Navigate to the Backend Folder

```bash
cd peoplehub/backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder and configure the required environment variables.

Keep your `.env` file private and do not upload it to GitHub.

### 5. Start the Backend Server

On Windows PowerShell:

```powershell
npm.cmd start
```

The backend server runs at:

`http://localhost:5000`

### 6. Start the Frontend

Open the `frontend/index.html` file using VS Code Live Server.

### 7. Access the Application

`http://localhost:5500/frontend/index.html`

**Important:** Use `localhost` consistently for the frontend and backend during local testing.

## Application Testing

The following functionalities have been tested:

- Admin registration and login.
- Candidate registration and login.
- Role-based dashboard redirection.
- Employee creation.
- Employee listing.
- Employee details updating.
- Employee deletion.
- Employee search and sorting.
- Admin-only employee API access.
- Candidate access restrictions.
- Logout functionality.

## Screenshots

Add your project screenshots in a folder named `screenshots`.

Recommended screenshots:

1. Home Page
2. Login Page
3. Registration Page
4. Admin Dashboard
5. Candidate Dashboard
6. Employee Management Page
7. Add Employee Page

## Project Status

Core frontend and backend development, authentication, role-based access control, and employee CRUD functionality have been completed and tested.

Online deployment is pending.

## Author

**PeopleHub – Employee Management System**

