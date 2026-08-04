# Employee List Management System

A full-stack Employee List Management System built using **React.js**, **Spring Boot**, and **MySQL**. The application allows authenticated users to securely manage employee records through Create, Read, Update, and Delete (CRUD) operations using RESTful APIs protected with JWT authentication.

---

## 🚀 Features

- 🔐 User Registration & Login
- 🛡️ JWT-based Authentication
- 👨‍💼 Add New Employee
- 📋 View Employee List
- ✏️ Update Employee Details
- ❌ Delete Employee Records
- 🔒 Protected Routes using React Router
- 🌐 RESTful API Integration
- 💾 MySQL Database Integration
- 🏗️ Layered Spring Boot Architecture

---

# 🛠️ Tech Stack

## Frontend

- React.js
- React Router DOM
- Axios
- Tailwind CSS

## Backend

- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT (JSON Web Token)

## Database

- MySQL

## Tools

- IntelliJ IDEA
- VS Code
- Postman
- MySQL Workbench
- Git
- GitHub

---

# 📂 Project Structure

```
Frontend (React)

├── Components
│   ├── Login
│   ├── Register
│   ├── EmployeeList
│   ├── AddEmployee
│   ├── UpdateEmployee
│   ├── Header
│   └── Footer
│
├── Services
│   ├── AuthService
│   └── EmployeeService
│
└── App.jsx


Backend (Spring Boot)

├── Controller
├── Service
├── Repository
├── Entity
├── DTO
├── Config
└── Security
```

---

# 🏗️ Architecture

```
React Frontend
        │
        ▼
 REST API (Axios)
        │
        ▼
Controller
        │
        ▼
Service
        │
        ▼
Repository (Spring Data JPA)
        │
        ▼
Hibernate
        │
        ▼
MySQL Database
```

---

# 🔐 Authentication Flow

1. User registers using username and password.
2. Password is encrypted using BCrypt before being stored.
3. User logs in.
4. Spring Security authenticates the credentials.
5. JWT token is generated.
6. Token is stored in browser Local Storage.
7. Every API request includes:

```
Authorization: Bearer <JWT_TOKEN>
```

8. JwtFilter validates the token before allowing access to protected APIs.

---

# 📌 CRUD Operations

## Create Employee

- Fill the employee form
- POST request to backend
- Employee saved into MySQL

---

## Read Employees

- Fetch employee list using GET API
- Display records in React table

---

## Update Employee

- Load employee details by ID
- Modify information
- Send PUT request

---

## Delete Employee

- Delete employee using DELETE API
- UI updates immediately without page refresh

---

# 🗃️ Database

### Users

Stores application login credentials.

| Field |
|-------|
| Username |
| Password (BCrypt Encrypted) |

---

### Employees

| Field |
|-------|
| Employee ID |
| Name |
| Email |
| Phone Number |
| Department |
| Designation |
| Hire Date |
| Employee Type |
| Status |

---

# 📡 REST APIs

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | `/api/auth/register` |
| POST | `/api/auth/login` |

---

## Employees

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/v1/employees` | Get All Employees |
| GET | `/api/v1/employees/{id}` | Get Employee By ID |
| POST | `/api/v1/employees` | Create Employee |
| PUT | `/api/v1/employees/{id}` | Update Employee |
| DELETE | `/api/v1/employees/{id}` | Delete Employee |

---

# 📖 Concepts Used

- React Functional Components
- React Hooks (`useState`, `useEffect`)
- React Router
- Axios
- REST APIs
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate ORM
- Layered Architecture
- Dependency Injection
- MySQL

---

# 💡 Learning Outcomes

Through this project I learned:

- Building a full-stack application
- Integrating React with Spring Boot
- Implementing JWT Authentication
- Designing RESTful APIs
- Using Spring Data JPA with Hibernate
- Applying layered architecture
- Managing frontend state with React Hooks

---

# ▶️ Running the Project

## Backend

```bash
git clone <repository-url>

cd employee-system-api

mvn spring-boot:run
```

Server starts at

```
http://localhost:8000
```

---

## Frontend

```bash
cd employee-list-management

npm install

npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

# 👨‍💻 Author

**Shounak Sarkar**

GitHub: https://github.com/shounak-sarkar

LinkedIn: https://www.linkedin.com/in/shounak-sarkar-41b53027a/

---

## ⭐ If you found this project helpful, consider giving it a star!
