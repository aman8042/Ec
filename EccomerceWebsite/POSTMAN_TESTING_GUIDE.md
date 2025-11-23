# Complete Postman Testing Guide for Full-Stack Authentication

## Prerequisites
1. Backend server running on `http://localhost:5000`
2. MySQL database `user_cred` with `users` table created
3. Postman installed

## API Endpoints Testing

### 1. Register New User
**Method:** POST  
**URL:** `http://localhost:5000/api/auth/register`  
**Headers:**
```
Content-Type: application/json
```
**Body (raw JSON):**
```json
{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "password123"
}
```
**Expected Response (200):**
```json
{
    "message": "User registered successfully"
}
```

**Error Cases:**
- **400 - Email already exists:**
```json
{
    "message": "Email already registered"
}
```
- **400 - Validation error:**
```json
{
    "message": "Username, email, and password are required"
}
```

### 2. Login User
**Method:** POST  
**URL:** `http://localhost:5000/api/auth/login`  
**Headers:**
```
Content-Type: application/json
```
**Body (raw JSON):**
```json
{
    "email": "john@example.com",
    "password": "password123"
}
```
**Expected Response (200):**
```json
{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
        "id": 1,
        "username": "johndoe",
        "email": "john@example.com"
    }
}
```

**Error Cases:**
- **404 - User not found:**
```json
{
    "message": "User not found"
}
```
- **401 - Incorrect password:**
```json
{
    "message": "Incorrect password"
}
```

### 3. Access Protected Route
**Method:** GET  
**URL:** `http://localhost:5000/api/protected`  
**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN_HERE
Content-Type: application/json
```
**Expected Response (200):**
```json
{
    "message": "Hello johndoe, you accessed protected route!",
    "user": {
        "id": 1,
        "username": "johndoe",
        "email": "john@example.com"
    }
}
```

**Error Cases:**
- **401 - No token:**
```json
{
    "message": "Unauthorized"
}
```
- **403 - Invalid token:**
```json
{
    "message": "Forbidden"
}
```

## Complete Testing Workflow

### Step 1: Test Registration
1. Open Postman
2. Create new POST request to `http://localhost:5000/api/auth/register`
3. Set Content-Type header to `application/json`
4. Add JSON body with username, email, password
5. Send request
6. Verify 200 response with success message

### Step 2: Test Login
1. Create new POST request to `http://localhost:5000/api/auth/login`
2. Set Content-Type header to `application/json`
3. Add JSON body with email and password from Step 1
4. Send request
5. Verify 200 response with token and user data
6. **Copy the token** for Step 3

### Step 3: Test Protected Route
1. Create new GET request to `http://localhost:5000/api/protected`
2. Add Authorization header: `Bearer YOUR_TOKEN_FROM_STEP_2`
3. Send request
4. Verify 200 response with welcome message

### Step 4: Test Error Cases
1. **Duplicate Registration:** Try registering same email again
2. **Invalid Login:** Try login with wrong email/password
3. **No Token:** Access protected route without Authorization header
4. **Invalid Token:** Access protected route with fake token

## Postman Collection Setup

Create a Postman Collection with these requests:

```json
{
    "info": {
        "name": "Full-Stack Auth API",
        "description": "Complete authentication system testing"
    },
    "item": [
        {
            "name": "Register User",
            "request": {
                "method": "POST",
                "header": [
                    {
                        "key": "Content-Type",
                        "value": "application/json"
                    }
                ],
                "body": {
                    "mode": "raw",
                    "raw": "{\n    \"username\": \"testuser\",\n    \"email\": \"test@example.com\",\n    \"password\": \"password123\"\n}"
                },
                "url": {
                    "raw": "http://localhost:5000/api/auth/register",
                    "protocol": "http",
                    "host": ["localhost"],
                    "port": "5000",
                    "path": ["api", "auth", "register"]
                }
            }
        },
        {
            "name": "Login User",
            "request": {
                "method": "POST",
                "header": [
                    {
                        "key": "Content-Type",
                        "value": "application/json"
                    }
                ],
                "body": {
                    "mode": "raw",
                    "raw": "{\n    \"email\": \"test@example.com\",\n    \"password\": \"password123\"\n}"
                },
                "url": {
                    "raw": "http://localhost:5000/api/auth/login",
                    "protocol": "http",
                    "host": ["localhost"],
                    "port": "5000",
                    "path": ["api", "auth", "login"]
                }
            }
        },
        {
            "name": "Protected Route",
            "request": {
                "method": "GET",
                "header": [
                    {
                        "key": "Authorization",
                        "value": "Bearer {{token}}"
                    }
                ],
                "url": {
                    "raw": "http://localhost:5000/api/protected",
                    "protocol": "http",
                    "host": ["localhost"],
                    "port": "5000",
                    "path": ["api", "protected"]
                }
            }
        }
    ]
}
```

## Environment Variables in Postman

Create environment with:
- `baseUrl`: `http://localhost:5000`
- `token`: (set this after login response)

## Troubleshooting

### Common Issues:
1. **CORS Error:** Ensure backend CORS is configured for frontend ports
2. **404 Not Found:** Check if backend server is running on port 5000
3. **500 Internal Error:** Check database connection and table exists
4. **Token Issues:** Ensure JWT_SECRET is set in .env file

### Network Error Handling:
- Frontend shows "Network error. Please check if the server is running."
- Check backend console for detailed error logs
- Verify database connection in backend logs
