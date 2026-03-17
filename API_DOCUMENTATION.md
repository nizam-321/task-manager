# API Documentation

Complete API reference for the Task Management Application.

## Base URL

```
Development: http://localhost:5000/api
Production: https://your-backend-url.com/api
```

## Table of Contents

- [Authentication](#authentication)
- [Authentication Endpoints](#authentication-endpoints)
- [Task Management Endpoints](#task-management-endpoints)
- [Error Handling](#error-handling)
- [Status Codes](#status-codes)

## Authentication

This API uses JWT (JSON Web Token) for authentication. Tokens are stored in HTTP-only cookies for security.

### Authentication Flow

1. **Register** or **Login** to receive a JWT token
2. Token is automatically stored in HTTP-only cookie
3. Include cookie in subsequent requests (automatic in browsers)
4. For API clients, include token in Authorization header: `Bearer <token>`

### Cookie Configuration

```javascript
{
  httpOnly: true,        // Prevents JavaScript access
  secure: true,          // HTTPS only 
  sameSite: 'strict',    // CSRF protection
  expires: 7 days        // Token expiration
}
```

---

## Authentication Endpoints

### 1. Register User

Create a new user account.

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "username": "defence123",
  "email": "defenc@example.com",
  "password": "defence123"
}
```

**Validation Rules:**
- `username`: 3-30 characters, alphanumeric and underscores only
- `email`: Valid email format
- `password`: Minimum 6 characters

**Success Response (201 Created):**
```json
{
    "status":"success",
"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5Yjk0YjQzNzhkYzVkNWI0NjQwOGY0OSIsImlhdCI6MTc3Mzc1MTEwOCwiZXhwIjoxNzc0MzU1OTA4fQ.Y4dqH7y3zFekMj9iudm46XarWwifku9ZNTARmDWCI7s",
"data":{"user":{"id":"69b94b4378dc5d5b46408f49",
"username":"defence123",
"email":"defenc@example.com"}}
}
```

**Error Response (400 Bad Request):**
```json
{
  "status": "error",
  "message": "Email already registered"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "defence123",
    "email": "defenc@example.com",
    "password": "defence123"
  }'
```

---

### 2. Login User

Authenticate existing user.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "defenc@example.com",
  "password": "defence123"
}
```

**Success Response (200 OK):**
```json
{
    "status":"success",
    "token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5Yjk0YjQzNzhkYzVkNWI0NjQwOGY0OSIsImlhdCI6MTc3Mzc1NDE1MiwiZXhwIjoxNzc0MzU4OTUyfQ.wHzf9wUBzh7Ai_vs129vtvLAIdUAiwr0IZl1CQ6NhB8",
    "data":{"user":{"id":"69b94b4378dc5d5b46408f49",
    "username":"defence123",
    "email":"defenc@example.com"}}
}
```

**Error Response (401 Unauthorized):**
```json
{
  "status": "error",
  "message": "Invalid credentials"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
"email": "defenc@example.com",
  "password": "defence123"
  }'
```

---

### 3. Get Current User

Get authenticated user's profile.

**Endpoint:** `GET /auth/me`

**Authentication:** Required

**Success Response (200 OK):**
```json
{
   "status":"success",
    "data":{
        "user":{
            "id":"69b94b4378dc5d5b46408f49",
            "username":"defence123",
            "email":"defenc@example.com",
            "createdAt":"2026-03-17T12:38:27.073Z"
            }}
}
```

**Error Response (401 Unauthorized):**
```json
{
  "status": "error",
  "message": "Not authenticated. Please login to access this resource."
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

### 4. Logout User

Logout and clear authentication cookie.

**Endpoint:** `POST /auth/logout`

**Authentication:** Required

**Success Response (200 OK):**
```json
{
  "status": "success",
  "message": "Logged out successfully"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## Task Management Endpoints

All task endpoints require authentication.

### 1. Create Task

Create a new task.

**Endpoint:** `POST /tasks`

**Authentication:** Required

**Request Body:**
```json
{
  "title": "Finish assignment",
  "description": "Write API documentation for tasks",
  "status": "pending"
}
```

**Field Descriptions:**
- `title` (required): Task title, max 200 characters
- `description` (optional): Task description, max 2000 characters
- `status` (optional): One of `pending`, `in-progress`, `completed` (default: `pending`)

**Success Response (201 Created):**
```json
{
"status":"success",
"data":{
    "task":{
        "user":"69b94b4378dc5d5b46408f49",
        "title":"Finish assignment",
        "description":"Write API documentation for tasks",
        "status":"pending",
        "_id":"69b95a4678dc5d5b46408f4f",
        "createdDate":"2026-03-17T13:42:30.419Z",
        "createdAt":"2026-03-17T13:42:30.426Z",
        "updatedAt":"2026-03-17T13:42:30.426Z",
        "__v":0
        }}
}
```

**Error Response (400 Bad Request):**
```json
{
  "status": "error",
  "message": "Title is required"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Complete project documentation",
    "description": "Write comprehensive API documentation",
    "status": "pending"
  }'
```

---

### 2. Get All Tasks

Retrieve all tasks for authenticated user with pagination, filtering, and search.

**Endpoint:** `GET /tasks`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | integer | 1 | Page number (min: 1) |
| `limit` | integer | 10 | Items per page (1-100) |
| `status` | string | - | Filter by status: `pending`, `in-progress`, `completed` |
| `search` | string | - | Search in title and description |
| `sortBy` | string | createdAt | Sort field: `title`, `status`, `createdAt`, `updatedAt` |
| `sortOrder` | string | desc | Sort order: `asc`, `desc` |

**Success Response (200 OK):**
```json
{
    "status": "success",
    "data": {
        "tasks": [
            {
                "_id": "69b95a4678dc5d5b46408f4f",
                "user": "69b94b4378dc5d5b46408f49",
                "title": "Finish assignment",
                "description": "Write API documentation for tasks",
                "status": "pending",
                "createdDate": "2026-03-17T13:42:30.419Z",
                "createdAt": "2026-03-17T13:42:30.426Z",
                "updatedAt": "2026-03-17T13:42:30.426Z",
                "__v": 0
            }
        ],
        "pagination": {
            "total": 1,
            "page": 1,
            "limit": 10,
            "pages": 1
        }
    }
}
```

**cURL Examples:**

```bash
# Get all tasks (default pagination)
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Get tasks with pagination
curl -X GET "http://localhost:5000/api/tasks?page=2&limit=20" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Filter by status
curl -X GET "http://localhost:5000/api/tasks?status=completed" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Search tasks
curl -X GET "http://localhost:5000/api/tasks?search=documentation" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Combined filters
curl -X GET "http://localhost:5000/api/tasks?page=1&limit=10&status=pending&search=project&sortBy=title&sortOrder=asc" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

### 3. Get Single Task

Retrieve a specific task by ID.

**Endpoint:** `GET /tasks/:id`

**Authentication:** Required

**URL Parameters:**
- `id`: MongoDB ObjectId of the task

**Success Response (200 OK):**
```json
{
    "status":"success",
    "data":{
        "task":{
            "_id":"69b95a4678dc5d5b46408f4f",
            "user":"69b94b4378dc5d5b46408f49",
            "title":"Finish assignment",
            "description":"Write API documentation for tasks",
            "status":"pending",
            "createdDate":"2026-03-17T13:42:30.419Z",
            "createdAt":"2026-03-17T13:42:30.426Z",
            "updatedAt":"2026-03-17T13:42:30.426Z",
            "__v":0}
            }
}
```

**Error Response (404 Not Found):**
```json
{
  "status": "error",
  "message": "Task not found"
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:5000/api/tasks/69b95a4678dc5d5b46408f4f \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

### 4. Update Task

Update an existing task.

**Endpoint:** `PUT /tasks/:id`

**Authentication:** Required

**URL Parameters:**
- `id`: MongoDB ObjectId of the task

**Request Body:**
```json
{
  "title": "Updated Task Title",
  "description": "Updated description for this task",
  "status": "completed"
}
```

**Note:** All fields are optional. Only provided fields will be updated.

**Success Response (200 OK):**
```json
{
    "status": "success",
    "data": {
        "task": {
            "_id": "69b95a4678dc5d5b46408f4f",
            "user": "69b94b4378dc5d5b46408f49",
            "title": "Updated Task Title",
            "description": "Updated description for this task",
            "status": "completed",
            "createdDate": "2026-03-17T13:42:30.419Z",
            "createdAt": "2026-03-17T13:42:30.426Z",
            "updatedAt": "2026-03-17T14:01:51.345Z",
            "__v": 0
        }
    }
}
```

**Error Response (404 Not Found):**
```json
{
  "status": "error",
  "message": "Task not found"
}
```

**cURL Example:**
```bash
curl -X PUT http://localhost:5000/api/tasks/69b95a4678dc5d5b46408f4f\
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "status": "completed"
  }'
```

---

### 5. Delete Task

Delete a task permanently.

**Endpoint:** `DELETE /tasks/:id`

**Authentication:** Required

**URL Parameters:**
- `id`: MongoDB ObjectId of the task

**Success Response (200 OK):**
```json
{
  "status": "success",
  "message": "Task deleted successfully"
}
```

**Error Response (404 Not Found):**
```json
{
  "status": "error",
  "message": "Task not found"
}
```

**cURL Example:**
```bash
curl -X DELETE http://localhost:5000/api/tasks/69b95a4678dc5d5b46408f4f \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## Error Handling

### Error Response Format

All errors follow a consistent format:

```json
{
  "status": "error",
  "message": "Human-readable error message"
}
```

### Common Error Scenarios

#### 1. Validation Errors (400 Bad Request)

```json
{
  "status": "error",
  "message": "Title cannot exceed 200 characters"
}
```

#### 2. Authentication Errors (401 Unauthorized)

```json
{
  "status": "error",
  "message": "Not authenticated. Please login to access this resource."
}
```

```json
{
  "status": "error",
  "message": "Invalid token. Please login again."
}
```

```json
{
  "status": "error",
  "message": "Token expired. Please login again."
}
```

#### 3. Not Found Errors (404 Not Found)

```json
{
  "status": "error",
  "message": "Task not found"
}
```

#### 4. Server Errors (500 Internal Server Error)

```json
{
  "status": "error",
  "message": "Internal server error"
}
```

---

## Status Codes

| Status Code | Description | Usage |
|-------------|-------------|-------|
| 200 | OK | Successful GET, PUT, DELETE requests |
| 201 | Created | Successful POST request (resource created) |
| 400 | Bad Request | Validation errors, malformed requests |
| 401 | Unauthorized | Missing or invalid authentication |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Server-side errors |

---

## Complete API Testing Flow

### 1. Register a New User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "test123"
  }'
```

### 2. Login (if already registered)

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "email": "test@example.com",
    "password": "test123"
  }'
```

**Save the token from response for subsequent requests.**

### 3. Create a Task

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "My First Task",
    "description": "This is a test task",
    "status": "pending"
  }'
```

### 4. Get All Tasks

```bash
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 5. Update Task Status

```bash
curl -X PUT http://localhost:5000/api/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "status": "completed"
  }'
```

### 6. Delete Task

```bash
curl -X DELETE http://localhost:5000/api/tasks/TASK_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 7. Logout

```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```
