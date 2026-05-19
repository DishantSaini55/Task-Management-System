# API Testing Guide

## Two Ways to Test the API

### Option 1: Interactive Swagger UI (Recommended for Quick Testing)

1. **Start the backend**:
```powershell
cd backend
npm run dev
```

2. **Visit**: `http://localhost:5000/api-docs`

3. **Test endpoints directly** in the browser:
   - Try "Register" endpoint
   - Copy the JWT token from the response
   - Click "Authorize" and paste the token
   - Test other protected endpoints

**Advantages:**
- No setup required
- Built-in authentication handling
- Beautiful interactive interface
- Instant feedback

---

### Option 2: Postman Collection

1. **Install Postman**: https://www.postman.com/downloads/

2. **Import the collection**:
   - Open Postman
   - Click "Import"
   - Select `Task-Management-API.postman_collection.json` from the `backend/` folder
   - Collection will be imported with all endpoints

3. **Set JWT Token Variable**:
   - After login, copy the JWT token from the response
   - In Postman, click the "Variables" tab
   - Set `jwt_token` variable to your token
   - All subsequent requests will use this token

4. **Test All Endpoints**:
   - Register a new user
   - Login and get token
   - Create tasks
   - Update tasks
   - Delete tasks

**Advantages:**
- Test automation
- Save request history
- Environment management
- Better for complex workflows

---

## Testing Workflow

### Step 1: Register User

**Endpoint**: `POST /api/v1/auth/register`

**Payload**:
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response** (201 Created):
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "username": "john_doe",
      "email": "john@example.com",
      "role": "user",
      "created_at": "2024-05-19T10:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Step 2: Create Task

**Endpoint**: `POST /api/v1/tasks`

**Headers**:
```
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

**Payload**:
```json
{
  "title": "Learn REST APIs",
  "description": "Study REST API design principles",
  "status": "in_progress",
  "priority": "high"
}
```

**Expected Response** (201 Created):
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": 1,
    "user_id": 1,
    "title": "Learn REST APIs",
    "description": "Study REST API design principles",
    "status": "in_progress",
    "priority": "high",
    "created_at": "2024-05-19T10:00:00.000Z",
    "updated_at": "2024-05-19T10:00:00.000Z"
  }
}
```

### Step 3: Get Tasks

**Endpoint**: `GET /api/v1/tasks?page=1&limit=10`

**Headers**:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Expected Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "tasks": [
      {
        "id": 1,
        "user_id": 1,
        "title": "Learn REST APIs",
        "description": "Study REST API design principles",
        "status": "in_progress",
        "priority": "high",
        "created_at": "2024-05-19T10:00:00.000Z",
        "updated_at": "2024-05-19T10:00:00.000Z"
      }
    ],
    "total": 1,
    "page": 1,
    "totalPages": 1
  }
}
```

### Step 4: Update Task

**Endpoint**: `PUT /api/v1/tasks/1`

**Headers**:
```
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

**Payload**:
```json
{
  "status": "completed"
}
```

**Expected Response** (200 OK):
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "id": 1,
    "user_id": 1,
    "title": "Learn REST APIs",
    "description": "Study REST API design principles",
    "status": "completed",
    "priority": "high",
    "created_at": "2024-05-19T10:00:00.000Z",
    "updated_at": "2024-05-19T10:05:00.000Z"
  }
}
```

### Step 5: Delete Task

**Endpoint**: `DELETE /api/v1/tasks/1`

**Headers**:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Expected Response** (200 OK):
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

---

## Common Errors & Solutions

### 401 Unauthorized
**Cause**: Missing or invalid JWT token

**Solution**:
- Make sure you logged in and got a token
- Include `Authorization: Bearer YOUR_TOKEN` header
- Token expiry is 7 days, login again if expired

### 400 Validation Failed
**Cause**: Invalid input data

**Solution**:
- Check error message for specific validation rules
- Password: minimum 8 characters
- Username: 3-30 alphanumeric characters
- Email: valid email format

### 403 Forbidden
**Cause**: Insufficient permissions

**Solution**:
- User can only access their own tasks
- Admin endpoints require admin role
- Check your user role

### 404 Not Found
**Cause**: Task ID doesn't exist

**Solution**:
- Verify the task ID is correct
- Check if task belongs to your user

---

## Using cURL Commands

If you prefer command line, use these cURL commands:

**Register**:
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Login**:
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Create Task** (replace TOKEN with your JWT):
```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "title": "Learn REST APIs",
    "description": "Study REST principles",
    "priority": "high",
    "status": "in_progress"
  }'
```

---

## Quick Links

- **Swagger UI**: http://localhost:5000/api-docs
- **Backend Server**: http://localhost:5000
- **Health Check**: http://localhost:5000/health
- **Postman Collection**: `./Task-Management-API.postman_collection.json`

---

**Happy Testing!** 🚀
