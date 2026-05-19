# Task Management API - Backend

Scalable REST API with Authentication, Role-Based Access Control, and Task Management.

## Features

✅ **Authentication & Authorization**
- User registration & login with password hashing (bcryptjs)
- JWT-based token authentication
- Role-based access control (user vs admin)
- Secure token storage and validation

✅ **RESTful API Design**
- API versioning (`/api/v1`)
- Comprehensive error handling
- Input validation using Joi
- Proper HTTP status codes
- Pagination support

✅ **CRUD Operations**
- Complete task management (Create, Read, Update, Delete)
- User management (admin only)
- Proper authorization checks for resource access

✅ **Database**
- PostgreSQL with connection pooling
- Optimized schema with indexes
- Foreign key constraints for data integrity

✅ **API Documentation**
- Swagger/OpenAPI documentation
- Interactive API documentation at `/api-docs`

✅ **Security**
- Password hashing with bcryptjs
- JWT token management
- Input sanitization & validation
- CORS configuration
- Secure error handling

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT + bcryptjs
- **Validation**: Joi
- **Documentation**: Swagger/OpenAPI
- **Development**: Nodemon

## Installation

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Setup

1. **Clone and Install Dependencies**
```bash
cd backend
npm install
```

2. **Configure Environment Variables**
```bash
cp .env.example .env
```

Edit `.env` with your settings:
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_management_db
DB_USER=postgres
DB_PASSWORD=your_password_here

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRY=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

3. **Create PostgreSQL Database**
```sql
CREATE DATABASE task_management_db;
```

4. **Start the Server**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will start at `http://localhost:5000`
API Documentation available at `http://localhost:5000/api-docs`

## API Endpoints

### Authentication (`/api/v1/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /profile` - Get current user profile (protected)
- `GET /users` - Get all users (admin only)

### Tasks (`/api/v1/tasks`)
- `GET /` - Get user's tasks or all tasks (admin)
- `POST /` - Create new task
- `GET /:taskId` - Get specific task
- `PUT /:taskId` - Update task
- `DELETE /:taskId` - Delete task

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  priority VARCHAR(50) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Request Examples

### Register User
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Task
```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Complete project",
    "description": "Finish the REST API",
    "status": "in_progress",
    "priority": "high"
  }'
```

## Complete API Documentation

### Interactive Swagger UI
Visit `http://localhost:5000/api-docs` for the interactive API explorer where you can test all endpoints directly.

### Authentication Endpoints

**Register User**
- **POST** `/api/v1/auth/register`
- **Body**: `{ "username": "john_doe", "email": "john@example.com", "password": "password123" }`
- **Response**: `{ "success": true, "data": { "user": {...}, "token": "JWT_TOKEN" } }`

**Login User**
- **POST** `/api/v1/auth/login`
- **Body**: `{ "email": "john@example.com", "password": "password123" }`
- **Response**: `{ "success": true, "data": { "user": {...}, "token": "JWT_TOKEN" } }`

**Get User Profile**
- **GET** `/api/v1/auth/profile`
- **Headers**: `Authorization: Bearer JWT_TOKEN`
- **Response**: `{ "success": true, "data": { "id": 1, "username": "john_doe", ... } }`

**Get All Users (Admin Only)**
- **GET** `/api/v1/auth/users`
- **Headers**: `Authorization: Bearer JWT_TOKEN`
- **Response**: `{ "success": true, "data": [{ "id": 1, "username": "john_doe", ... }] }`

### Task Management Endpoints

**Get Tasks (with Pagination)**
- **GET** `/api/v1/tasks?page=1&limit=10`
- **Headers**: `Authorization: Bearer JWT_TOKEN`
- **Response**: `{ "success": true, "data": { "tasks": [...], "total": 5, "page": 1, "totalPages": 1 } }`

**Create Task**
- **POST** `/api/v1/tasks`
- **Headers**: `Authorization: Bearer JWT_TOKEN`
- **Body**: 
```json
{
  "title": "Complete project",
  "description": "Finish REST API development",
  "status": "in_progress",
  "priority": "high"
}
```
- **Response**: `{ "success": true, "data": { "id": 1, "user_id": 1, "title": "Complete project", ... } }`

**Get Specific Task**
- **GET** `/api/v1/tasks/:taskId`
- **Headers**: `Authorization: Bearer JWT_TOKEN`
- **Response**: `{ "success": true, "data": { "id": 1, "title": "Complete project", ... } }`

**Update Task**
- **PUT** `/api/v1/tasks/:taskId`
- **Headers**: `Authorization: Bearer JWT_TOKEN`
- **Body**: `{ "status": "completed", "priority": "low" }` (all fields optional)
- **Response**: `{ "success": true, "data": { "id": 1, "title": "Complete project", "status": "completed", ... } }`

**Delete Task**
- **DELETE** `/api/v1/tasks/:taskId`
- **Headers**: `Authorization: Bearer JWT_TOKEN`
- **Response**: `{ "success": true, "message": "Task deleted successfully" }`

## Error Handling

All errors follow a consistent format:
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["specific error 1", "specific error 2"]
}
```

### HTTP Status Codes
- **200**: Success
- **201**: Created
- **400**: Validation error
- **401**: Unauthorized (no token)
- **403**: Forbidden (insufficient permissions)
- **404**: Not found
- **409**: Conflict (duplicate user)
- **500**: Server error

## Scalability & Production Considerations

### Performance Optimization
- **Database**: Connection pooling enabled (default 10 connections)
- **Indexes**: Optimized indexes on frequently queried fields (email, username, user_id)
- **Pagination**: Implemented for task lists to handle large datasets
- **Caching**: Ready for Redis integration for user profiles and task lists

### Scaling Strategies
1. **Horizontal Scaling**: Deploy multiple backend instances behind a load balancer
2. **Database Optimization**: Implement read replicas for high traffic scenarios
3. **Caching Layer**: Add Redis for frequent queries (user profiles, permissions)
4. **Microservices**: Split into auth service, task service, and notification service
5. **Container Deployment**: Docker-ready for Kubernetes orchestration
6. **Monitoring**: Structured logging with error tracking recommended

### Recommended Tools for Production
- **Load Balancer**: Nginx, HAProxy, or AWS ALB
- **Caching**: Redis
- **Monitoring**: Prometheus + Grafana or DataDog
- **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)
- **Container Orchestration**: Kubernetes or Docker Swarm
- **CI/CD**: GitHub Actions, GitLab CI, or Jenkins

### Database Scaling
- Current setup supports ~1,000-5,000 concurrent users
- For 10K+ users: implement database replication and read/write splitting
- For 100K+ users: consider database sharding by user_id

## Security Considerations

1. **Password Security**: Passwords are hashed using bcryptjs with 10 salt rounds
2. **Token Security**: JWT tokens expire after 7 days
3. **Input Validation**: All inputs are validated using Joi schemas
4. **Authorization**: Role-based access control ensures users can only access their data
5. **CORS**: Configured to allow only specified origins

## Scalability Notes

See `SCALABILITY.md` for detailed scalability recommendations including:
- Database optimization & sharding
- Caching strategies (Redis)
- Load balancing
- Microservices architecture
- Docker containerization
- Logging & monitoring
- Rate limiting

## Development

### Project Structure
```
backend/
├── src/
│   ├── config/          # Database and Swagger configuration
│   ├── controllers/     # Business logic
│   ├── middleware/      # Authentication & error handling
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── utils/           # Helper functions (auth, validation)
│   └── server.js        # Main server file
├── .env.example         # Example environment variables
├── package.json         # Dependencies
└── README.md           # This file
```

### Available Scripts

```bash
npm run dev    # Start development server with hot reload
npm start      # Start production server
npm test       # Run tests (to be implemented)
```

## Testing

Use tools like Postman or curl to test the API. Full test suite to be implemented.

## License

MIT

## Support

For issues or questions, please create an issue in the GitHub repository.
