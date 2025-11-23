# Quick Start Guide - Fix Network Error

## The Issue
"Network error. Please check if the server is running." means your backend server isn't running on port 5000.

## Solution - Start Backend Server

### Step 1: Setup Database (Required First)
```bash
# Open MySQL Command Line or MySQL Workbench
mysql -u root -p

# Run this command:
source C:\Users\Lenovo\Downloads\sendo\backend\database_setup.sql
```

### Step 2: Start Backend Server
```bash
# Open terminal/command prompt
cd C:\Users\Lenovo\Downloads\sendo\backend

# Start the server
node app.js
```

**Expected Output:**
```
Server running on port 5000
CORS enabled for frontend on ports 3000 and 5173
MySQL connected to database: user_cred
```

### Step 3: Start Frontend (New Terminal)
```bash
# Open NEW terminal/command prompt
cd C:\Users\Lenovo\Downloads\sendo\sendo

# Start React app
npm start
```

## Test the Fix

1. **Backend Test:** Open browser to `http://localhost:5000/api/protected`
   - Should show: `{"message":"Unauthorized"}` (this is correct - no token provided)

2. **Frontend Test:** Open browser to `http://localhost:5173` or `http://localhost:3000`
   - Should redirect to login page
   - Try registering a new user
   - Try logging in

## Common Issues

### "Database connection failed"
- Make sure MySQL is running
- Check password in `.env` file matches your MySQL root password
- Run the database setup SQL script

### "Port 5000 already in use"
```bash
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

### "Cannot find module"
```bash
cd C:\Users\Lenovo\Downloads\sendo\backend
npm install
```

## Final Check
- Backend running on port 5000 ✓
- Frontend running on port 5173/3000 ✓  
- Database `user_cred` exists ✓
- No more "Network error" messages ✓
