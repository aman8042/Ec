# Full-Stack Authentication Setup Guide

## Issues Identified and Fixed

### 1. Backend Issues (CRITICAL)
- **Missing `express.json()` middleware** - Backend couldn't parse JSON request bodies
- **No input validation** - Requests could fail silently
- **Poor error handling** - Generic 500 errors without details
- **Missing start scripts** in package.json

### 2. Database Issues
- **Users table might not exist** - Created setup_database.sql
- **No proper error handling** for database connection issues

### 3. Frontend Issues
- **Inadequate error handling** - No proper feedback to users
- **No loading states** - Poor UX during requests
- **No token validation** - Could send requests without tokens

## Step-by-Step Setup Instructions

### 1. Database Setup
```bash
# Connect to MySQL as root
mysql -u root -p

# Run the setup script
source C:\Users\Lenovo\Downloads\sendo\backend\setup_database.sql

# Or manually create:
CREATE DATABASE IF NOT EXISTS user_Cred;
USE user_Cred;
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Backend Setup
```bash
cd C:\Users\Lenovo\Downloads\sendo\backend

# Install dependencies
npm install

# Start the server
npm run dev
# or
npm start
```

### 3. Frontend Setup
```bash
cd C:\Users\Lenovo\Downloads\sendo\sendo

# Install dependencies (if needed)
npm install

# Start React app
npm start
```

## Testing Guide

### 1. Test Backend with Postman

#### Register User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
    "username": "testuser",
    "password": "password123"
}
```

Expected Response:
```json
{
    "message": "User registered successfully!"
}
```

#### Login User
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
    "username": "testuser",
    "password": "password123"
}
```

Expected Response:
```json
{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
        "id": 1,
        "username": "testuser"
    }
}
```

#### Test Protected Route
```
GET http://localhost:5000/api/protected
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

Expected Response:
```json
{
    "message": "Hello testuser, you accessed protected route!"
}
```

### 2. Test Frontend Flow

1. **Registration**: Go to `/signup` and create a new user
2. **Login**: Go to `/login` and login with credentials
3. **Protected Route**: Go to `/dashboard` and click "Get Protected Data"

### 3. Common Error Solutions

#### "Cannot GET /api/auth/login"
- **Cause**: Server not running or wrong HTTP method
- **Solution**: Ensure backend is running on port 5000, use POST not GET

#### "404 Not Found"
- **Cause**: Backend server not running
- **Solution**: Start backend with `npm run dev`

#### "500 Internal Server Error"
- **Cause**: Database connection issues or missing table
- **Solution**: Run setup_database.sql and check MySQL connection

#### "Request body undefined"
- **Cause**: Missing express.json() middleware
- **Solution**: Already fixed in app.js

#### "Token expired" or "Invalid token"
- **Cause**: JWT expired or malformed
- **Solution**: Login again to get new token

## Environment Variables (.env)
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=Sneha@123
DB_NAME=user_Cred
JWT_SECRET=very_secret_string_here_change_it
JWT_EXPIRES_IN=15m
REFRESH_SECRET=refresh_secret_change_it
REFRESH_EXPIRES_IN=7d
NODE_ENV=development
```

## Key Files Modified

1. **backend/app.js** - Added express.json() middleware and logging
2. **backend/routes/auth.js** - Enhanced error handling and validation
3. **backend/package.json** - Added start scripts
4. **frontend/src/pages/Dashboard.jsx** - Improved error handling and UI
5. **backend/setup_database.sql** - Database setup script

## Testing Checklist

- [ ] MySQL server is running
- [ ] Database and users table exist
- [ ] Backend server starts without errors (port 5000)
- [ ] Frontend starts without errors (port 3000)
- [ ] Can register new user via Postman
- [ ] Can login user via Postman
- [ ] Can access protected route with valid token
- [ ] Frontend registration works
- [ ] Frontend login works
- [ ] Dashboard shows protected data
- [ ] Logout clears token and redirects

## Troubleshooting Commands

```bash
# Check if MySQL is running
mysqladmin -u root -p status

# Check if backend port is in use
netstat -ano | findstr :5000

# Check backend logs
# Look for console.log messages in terminal

# Check frontend network tab
# Open browser DevTools > Network tab
```
