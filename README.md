# Jivanta-Lifesciences Management Portal

A full-stack company management portal for **Jivanta-Lifesciences** built with **React, Vite, Node.js, Express.js, MongoDB, Mongoose, JWT, and bcrypt**.

The project currently has a working authentication and authorization foundation, separate dashboards for Admin/Manager/Employee, and an Admin User Management module.

---

## 1. Project Overview

The application is designed around role-based access control:

| Role | Access |
|---|---|
| Admin | Administrative and user-management features |
| Manager | Manager-level features |
| Employee | Employee-level features |

Current security architecture:

- JWT authentication
- Authentication middleware
- Role-based authorization middleware
- bcrypt password hashing
- MongoDB + Mongoose
- Password excluded from user-list responses

Current frontend architecture:

- React + Vite
- React Router
- Fetch API
- Local Storage for JWT and basic user information
- Separate dashboards by role

---

## 2. Technology Stack

### Frontend

- React
- Vite
- React Router DOM
- JavaScript / JSX
- CSS
- Fetch API
- Local Storage

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- jsonwebtoken
- bcryptjs
- dotenv
- Nodemon

### Development and Testing

- Visual Studio Code
- Postman
- MongoDB Atlas
- Chrome Developer Tools

---

## 3. Architecture

```text
React + Vite Frontend
        |
        | HTTP / REST API
        v
Node.js + Express Backend
        |
        +--> Authentication Middleware
        |
        +--> Role Middleware
        |
        +--> Controllers
        |
        v
MongoDB Atlas + Mongoose
```

---

## 4. Project Folder Structure

```text
Jivanta-Lifesciences/
|
+-- docs/
|   +-- Project documentation
|
+-- client/
|   |
|   +-- public/
|   |
|   +-- src/
|       |
|       +-- assets/
|       |   +-- hero.png
|       |   +-- react.svg
|       |   +-- vite.svg
|       |
|       +-- components/
|       |   +-- Reusable React components
|       |
|       +-- pages/
|       |   +-- Login.jsx
|       |   +-- AdminDashboard.jsx
|       |   +-- ManagerDashboard.jsx
|       |   +-- EmployeeDashboard.jsx
|       |   +-- Additional pages
|       |
|       +-- services/
|       |   +-- api.js
|       |
|       +-- App.jsx
|       +-- App.css
|       +-- index.css
|       +-- main.jsx
|   |
|   +-- index.html
|   +-- package.json
|   +-- package-lock.json
|   +-- eslint.config.js
|
+-- server/
|   |
|   +-- src/
|       |
|       +-- config/
|       |   +-- db.js
|       |
|       +-- controllers/
|       |   +-- userController.js
|       |   +-- adminUserController.js
|       |
|       +-- middleware/
|       |   +-- authMiddleware.js
|       |   +-- roleMiddleware.js
|       |
|       +-- models/
|       |   +-- user.js
|       |
|       +-- routes/
|       |   +-- userRoutes.js
|       |   +-- protectedRoutes.js
|       |   +-- adminUserRoutes.js
|       |
|       +-- scripts/
|       |   +-- createAdmin.js
|       |
|       +-- services/
|       |   +-- Backend service layer
|       |
|       +-- utils/
|       |   +-- Utility functions
|       |
|       +-- validators/
|       |   +-- Request validation
|       |
|       +-- app.js
|   |
|   +-- server.js
|   +-- .env
|   +-- package.json
|   +-- package-lock.json
|
+-- .gitignore
+-- README.md
```

> Some folders are prepared for future modules. The main implemented files are listed above.

---

## 5. Frontend Routes

The React application currently contains:

```text
/login
/admin
/manager
/employee
```

Unknown routes redirect to:

```text
/login
```

---

## 6. Login System

File:

```text
client/src/pages/Login.jsx
```

Features:

- Email input
- Password input
- Required-field validation
- Loading state
- Error handling
- API login
- JWT storage
- User information storage
- Role-based navigation

### Login flow

```text
Email + Password
      |
      v
Login.jsx
      |
      v
loginUser()
      |
      v
POST /api/users/login
      |
      v
userController.js
      |
      v
Find user in MongoDB
      |
      v
bcrypt.compare()
      |
      v
Generate JWT
      |
      v
Return token + user
      |
      v
localStorage
      |
      v
Role-based dashboard
```

---

## 7. API Service

File:

```text
client/src/services/api.js
```

Base URL:

```js
const API_URL = "http://localhost:5000/api";
```

Current login function:

```text
loginUser(email, password)
```

It calls:

```http
POST /api/users/login
```

---

## 8. JWT Authentication

After successful login:

```js
localStorage.setItem("token", data.token);
localStorage.setItem("user", JSON.stringify(data.user));
```

The browser stores:

```text
token
user
```

You can inspect them in:

```text
Chrome DevTools
    -> Application
    -> Local Storage
    -> http://localhost:5173
```

The JWT payload contains:

```text
userId
email
role
```

Current expiration:

```text
1 day
```

---

## 9. User Model

File:

```text
server/src/models/user.js
```

Schema fields:

```text
name
email
password
role
createdAt
updatedAt
```

Allowed roles:

```text
admin
manager
employee
```

Default:

```text
employee
```

Mongoose timestamps are enabled:

```js
timestamps: true
```

---

## 10. Password Security

Passwords are hashed using `bcryptjs` before being stored.

```text
Plain password
      |
      v
bcrypt.hash()
      |
      v
Hashed password
      |
      v
MongoDB
```

During login:

```text
Entered password
      |
      v
bcrypt.compare()
      |
      v
Stored password hash
```

---

## 11. User Registration API

File:

```text
server/src/controllers/userController.js
```

Endpoint:

```http
POST /api/users
```

Example:

```json
{
  "name": "Test Employee",
  "email": "employee@test.com",
  "password": "Employee@123"
}
```

This general registration endpoint uses the User model's default role:

```text
employee
```

---

## 12. Login API

Endpoint:

```http
POST /api/users/login
```

Example:

```json
{
  "email": "employee@test.com",
  "password": "Employee@123"
}
```

Successful response contains:

```text
success
message
token
user
```

---

## 13. Authentication Middleware

File:

```text
server/src/middleware/authMiddleware.js
```

Responsibilities:

1. Read the Bearer token.
2. Verify the JWT.
3. Reject missing/invalid/expired tokens.
4. Attach authenticated user information to `req.user`.

Required header:

```http
Authorization: Bearer <JWT_TOKEN>
```

Invalid/expired token:

```http
401 Unauthorized
```

Example:

```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

---

## 14. Role Middleware

File:

```text
server/src/middleware/roleMiddleware.js
```

The middleware accepts allowed roles:

```js
roleMiddleware("admin")
```

or:

```js
roleMiddleware("admin", "manager")
```

Authorization flow:

```text
No user
  -> 401 Unauthorized

Authenticated user
  -> Check role

Allowed role
  -> next()

Wrong role
  -> 403 Forbidden
```

Example:

```json
{
  "success": false,
  "message": "Access denied"
}
```

---

## 15. Protected Routes

File:

```text
server/src/routes/protectedRoutes.js
```

### Profile

```http
GET /api/protected/profile
```

Any logged-in user can access.

### Admin

```http
GET /api/protected/admin
```

Admin only.

### Manager

```http
GET /api/protected/manager
```

Allowed:

```text
admin
manager
```

### Employee

```http
GET /api/protected/employee
```

Allowed:

```text
admin
manager
employee
```

---

# 16. Admin User Management

This is the major feature developed after authentication.

Files:

```text
server/src/routes/adminUserRoutes.js
server/src/controllers/adminUserController.js
```

Base endpoint:

```text
/api/admin/users
```

Every admin-user-management API uses:

```text
authMiddleware
+
roleMiddleware("admin")
```

---

## 16.1 Get All Users

```http
GET /api/admin/users
```

Admin only.

The controller uses:

```js
.select("-password")
```

so passwords are not returned.

Response contains:

```text
success
count
users
```

---

## 16.2 Get Single User

```http
GET /api/admin/users/:id
```

Admin only.

Returns a single user without the password.

Example:

```text
GET /api/admin/users/USER_ID
```

---

## 16.3 Create User by Admin

```http
POST /api/admin/users
```

Admin only.

Supported roles:

```text
admin
manager
employee
```

Example:

```json
{
  "name": "New Employee",
  "email": "newemployee@test.com",
  "password": "Employee@123",
  "role": "employee"
}
```

Successful response:

```http
201 Created
```

The password is hashed automatically by the User model.

---

## 16.4 Update User

```http
PUT /api/admin/users/:id
```

Admin only.

Supported fields:

```text
name
email
password
role
```

The controller checks:

- User existence
- Valid role
- Duplicate email
- Password update

Password is re-hashed because the update uses:

```js
user.save()
```

---

## 16.5 Delete User

```http
DELETE /api/admin/users/:id
```

Admin only.

The current implementation also prevents an admin from deleting their own account.

---

# 17. Admin Dashboard

File:

```text
client/src/pages/AdminDashboard.jsx
```

Current UI:

```text
Jivanta-Lifesciences
Admin Dashboard

Welcome, [Admin Name]
You are logged in as admin.

Users
Employees
Reports
Settings

Logout
```

Logout removes:

```text
token
user
```

and redirects to:

```text
/login
```

---

# 18. Manager Dashboard

File:

```text
client/src/pages/ManagerDashboard.jsx
```

Current sections:

```text
Team
Tasks
Reports
```

Manager information is loaded from Local Storage.

Logout is implemented.

---

# 19. Employee Dashboard

File:

```text
client/src/pages/EmployeeDashboard.jsx
```

Current sections:

```text
My Tasks
My Profile
```

Employee information is loaded from Local Storage.

Logout is implemented.

---

# 20. Admin User Management UI

Current page:

```text
/admin/users
```

Implemented UI:

- User Management heading
- Total user count
- Users table
- Name
- Email
- Role
- Created date
- Edit button
- Delete button
- Add User button
- Add User modal

The page is connected to the backend API.

---

# 21. Add User Feature

The Add User modal contains:

```text
Name
Email
Password
Role
```

Role options:

```text
Admin
Manager
Employee
```

Flow:

```text
Admin
  |
  v
/admin/users
  |
  v
+ Add User
  |
  v
Fill form
  |
  v
Create User
  |
  v
POST /api/admin/users
  |
  v
adminUserController
  |
  v
User.create()
  |
  v
MongoDB
  |
  v
New user appears in table
```

The frontend-to-backend-to-database creation flow has been successfully verified.

---

# 22. API Summary

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/users` | Public | Register user |
| POST | `/api/users/login` | Public | Login |
| GET | `/api/protected/profile` | Authenticated | Protected profile test |
| GET | `/api/protected/admin` | Admin | Admin authorization test |
| GET | `/api/protected/manager` | Admin/Manager | Manager authorization test |
| GET | `/api/protected/employee` | Admin/Manager/Employee | Employee authorization test |
| GET | `/api/admin/users` | Admin | Get all users |
| GET | `/api/admin/users/:id` | Admin | Get one user |
| POST | `/api/admin/users` | Admin | Create user |
| PUT | `/api/admin/users/:id` | Admin | Update user |
| DELETE | `/api/admin/users/:id` | Admin | Delete user |

---

# 23. Express Route Mounting

The backend mounts the main routes as:

```js
app.use("/api/users", userRoutes);
app.use("/api/protected", protectedRoutes);
app.use("/api/admin/users", adminUserRoutes);
```

Therefore:

```text
userRoutes.js
    -> /api/users

protectedRoutes.js
    -> /api/protected

adminUserRoutes.js
    -> /api/admin/users
```

---

# 24. Testing Performed

The API has been tested using Postman.

## Admin token

```http
GET /api/protected/admin
```

with a valid admin token:

```text
200 OK
```

## Employee token against admin endpoint

```http
GET /api/admin/users
```

with an employee token:

```text
403 Forbidden
```

Response:

```json
{
  "success": false,
  "message": "Access denied"
}
```

This confirms role-based authorization is working.

## Invalid/expired token

Protected API with an invalid token:

```text
401 Unauthorized
```

Response:

```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

---

# 25. Environment Variables

Backend `.env` should contain values similar to:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Never commit the real `.env` to GitHub.

Recommended `.gitignore` entry:

```text
.env
```

---

# 26. Running the Project

## Backend

```bash
cd server
npm install
npm run dev
```

Backend:

```text
http://localhost:5000
```

## Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Run both servers together during development.

---

# 27. Development Workflow

For every new feature, follow:

```text
1. Database Model
       |
2. Controller
       |
3. Route
       |
4. Authentication
       |
5. Authorization
       |
6. API Test
       |
7. Frontend API Service
       |
8. React Page / Component
       |
9. UI Test
       |
10. Error Handling
```

This separates frontend, backend, API, authentication, authorization, and database problems.

---

# 28. Current Completed Work

```text
[✓] React + Vite frontend
[✓] Node.js + Express backend
[✓] MongoDB Atlas connection
[✓] Mongoose User model
[✓] User timestamps
[✓] bcrypt password hashing
[✓] User registration API
[✓] User login API
[✓] JWT generation
[✓] JWT authentication middleware
[✓] Role-based authorization middleware
[✓] Protected routes
[✓] Admin authorization
[✓] Manager authorization
[✓] Employee authorization
[✓] Admin dashboard
[✓] Manager dashboard
[✓] Employee dashboard
[✓] Logout
[✓] Local Storage token handling
[✓] Admin User Management backend
[✓] Get all users
[✓] Get single user
[✓] Create user by admin
[✓] Update user backend
[✓] Delete user backend
[✓] User Management page
[✓] User table
[✓] Total user count
[✓] Add User modal
[✓] Add User frontend -> backend -> MongoDB flow
[✓] Postman authorization testing
```

---

# 29. Current Known Improvement

The Add User feature was working, but a newly created row displayed:

```text
Created: Invalid Date
```

The cause is that the create-user response must return the timestamp fields used by the frontend.

Recommended response:

```js
res.status(201).json({
  success: true,
  message: "User created successfully",
  user: {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  },
});
```

This keeps the create-user response consistent with the Get All Users response.

---

# 30. Next Development Roadmap

## Phase 1 - Complete User Management

```text
[ ] Fix Created Date
[ ] Complete Edit User UI
[ ] Complete Delete User UI
[ ] Delete confirmation modal
[ ] Search users
[ ] Filter by role
[ ] User details
[ ] Pagination
```

## Phase 2 - Employee Management

```text
[ ] Employee profiles
[ ] Department
[ ] Designation
[ ] Joining date
[ ] Employee status
[ ] Employee list
```

## Phase 3 - Manager Management

```text
[ ] Manager profile
[ ] Team management
[ ] Assign employees
[ ] Team reports
```

## Phase 4 - Task Management

```text
[ ] Create task
[ ] Assign task
[ ] Task status
[ ] Priority
[ ] Due date
[ ] Employee task dashboard
[ ] Manager task dashboard
```

## Phase 5 - Reports

```text
[ ] Dashboard statistics
[ ] Employee reports
[ ] Manager reports
[ ] Task reports
[ ] Export reports
[ ] Date filters
```

## Phase 6 - Profile and Settings

```text
[ ] My Profile
[ ] Change password
[ ] Company settings
[ ] System settings
[ ] Security settings
```

## Phase 7 - Production Security

```text
[ ] Request validation
[ ] Rate limiting
[ ] Helmet/security headers
[ ] Production CORS configuration
[ ] Secure authentication cookies
[ ] Refresh tokens
[ ] Audit logs
[ ] Better ObjectId validation
```

---

# 31. Production Security Checklist

Before production deployment, improve:

- Strong production JWT secret
- HTTPS
- Secure cookie strategy
- Rate limiting
- Request validation
- CORS restrictions
- Helmet/security headers
- Login attempt protection
- Password reset
- Refresh token strategy
- Audit logging
- Production environment variables
- MongoDB access restrictions

---

# 32. Project Milestones

## Milestone 1 - Authentication & Authorization

```text
████████████████████ 100%
```

Completed:

```text
JWT
bcrypt
Login
Roles
Protected APIs
Admin authorization
Manager authorization
Employee authorization
```

## Milestone 2 - Admin User Management

```text
██████████████░░░░░░ 70%
```

Completed:

```text
User list
User count
Add user
CRUD backend
Role selection
Admin-only authorization
User management UI
```

Remaining:

```text
Edit UI
Delete UI
Search
Filter
Details
Pagination
```

---

# 33. Important Development Rule

Do not treat Postman testing as the final goal.

Postman is used to verify the backend/API.

The actual product development continues through:

```text
Backend
   +
API
   +
Authentication
   +
Authorization
   +
React UI
   +
Database
   =
Complete Feature
```

The project should therefore continue feature-by-feature from the current working foundation.

---

# 34. Author

**Developer:** Vikash Upadhyay

**Project:** Jivanta-Lifesciences Management Portal

**Status:** Active Development

---

# 35. License

This is currently a private/internal development project.

Add an open-source license only if the project is later intended to be publicly distributed.

---

## Current Status

**Authentication + Authorization + Dashboards + initial Admin User Management are operational.**

The next development target is to finish User Management and then build Employee Management, Manager Management, Tasks, Reports, Profile, and Settings.
