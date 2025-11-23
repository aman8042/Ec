# Email-Based Authentication Setup Guide

## Updated System Overview

Your authentication system has been updated to use **email-based authentication** instead of username-based. Here's what was changed:

## Backend Changes

### 1. Database Schema Updated
- Added `email` field to users table
- Email is now the unique identifier for login
- Username is still stored but not used for authentication

### 2. API Endpoints Updated

**Registration: POST /api/auth/register**
```json
{
    "username": "johndoe",
    "email": "john@example.com", 
    "password": "password123"
}
```

**Login: POST /api/auth/login**
```json
{
    "email": "john@example.com",
    "password": "password123"
}
```

## Frontend Components Updated

### 1. Signup.jsx
- ✅ Collects username, email, and password
- ✅ Shows "Email already registered" for duplicate emails
- ✅ Shows "User registered successfully!" on success
- ✅ Redirects to login after 2 seconds
- ✅ Proper loading states and error handling

### 2. Login.jsx  
- ✅ Uses email field for login (labeled as "Email Address")
- ✅ Shows "User not found" for invalid email
- ✅ Shows "Incorrect password" for wrong password
- ✅ Stores JWT token in localStorage on success
- ✅ Redirects to /dashboard on successful login

### 3. Dashboard.jsx
- ✅ Fetches protected route with JWT token
- ✅ Shows welcome message if token is valid
- ✅ Redirects to login if token is missing/invalid
- ✅ Proper error handling and logout functionality

## Setup Instructions

### 1. Database Setup
```bash
# Connect to MySQL
mysql -u root -p

# For new setup:
source C:\Users\Lenovo\Downloads\sendo\backend\setup_database.sql

# For existing database migration:
source C:\Users\Lenovo\Downloads\sendo\backend\migrate_database.sql
```

### 2. Start Backend
```bash
cd C:\Users\Lenovo\Downloads\sendo\backend
npm install
npm run dev
```

### 3. Start Frontend
```bash
cd C:\Users\Lenovo\Downloads\sendo\sendo
npm start
```

## Testing the Complete Flow

### 1. Registration Flow
1. Go to `http://localhost:3000/signup`
2. Enter username: `testuser`
3. Enter email: `test@example.com`
4. Enter password: `password123`
5. Confirm password: `password123`
6. Click "Sign Up"
7. Should show "User registered successfully!"
8. Automatically redirects to login page

### 2. Login Flow
1. Go to `http://localhost:3000/login`
2. Enter email: `test@example.com`
3. Enter password: `password123`
4. Click "Sign In"
5. Should redirect to `/dashboard`

### 3. Dashboard Flow
1. Should automatically load protected data
2. Shows welcome message with username
3. Click "Logout" to clear token and return to login

### 4. Error Testing

**Registration Errors:**
- Try registering with same email → "Email already registered"
- Try short password → "Password must be at least 6 characters long"
- Try mismatched passwords → "Passwords do not match!"

**Login Errors:**
- Try non-existent email → "User not found"
- Try wrong password → "Incorrect password"
- Try without backend running → "Network error"

## API Testing with Postman

### Register User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
}
```

### Login User
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
    "email": "test@example.com",
    "password": "password123"
}
```

### Access Protected Route
```
GET http://localhost:5000/api/protected
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

## Key Features Implemented

✅ **Email-based authentication** (not username)
✅ **Specific error messages** as requested
✅ **JWT token storage** in localStorage
✅ **Automatic redirects** after success
✅ **Protected route access** with token validation
✅ **Proper loading states** and user feedback
✅ **Form validation** on both frontend and backend
✅ **Responsive Material-UI design**

## File Structure
```
backend/
├── app.js (updated with middleware)
├── routes/auth.js (email-based auth)
├── middleware/auth.js (JWT validation)
├── db.js (MySQL connection)
├── setup_database.sql (new database)
├── migrate_database.sql (existing database)
└── package.json (with start scripts)

frontend/src/
├── pages/
│   ├── Login.jsx (email-based login)
│   ├── Signup.jsx (email registration)
│   └── Dashboard.jsx (protected route)
└── App.jsx (routing with protection)
```

## Troubleshooting

**"Email already registered"** → Use different email or check existing users
**"User not found"** → Check email spelling or register first
**"Network error"** → Ensure backend is running on port 5000
**"Token expired"** → Login again to get new token
**Database errors** → Run setup_database.sql or migrate_database.sql

The system now works exactly as you specified with email-based authentication and proper error handling throughout the entire flow.
