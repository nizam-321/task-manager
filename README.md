# Task Management Application

A full-stack task management application built with Next.js, Node.js, Express, and MongoDB. Features secure authentication, CRUD operations, and a modern, responsive UI.

## 🚀 Live Demo

- **Frontend:** [To be deployed on Vercel]
- **Backend API:** [To be deployed on Render/Railway]

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Security Features](#security-features)
- [Deployment](#deployment)

## ✨ Features

### Core Features
- ✅ User registration and login with JWT authentication
- ✅ Secure password hashing using bcrypt
- ✅ HTTP-only cookie-based token storage
- ✅ Complete CRUD operations for tasks
- ✅ User-specific task management (authorization)
- ✅ Task pagination, filtering, and search
- ✅ Protected frontend routes
- ✅ Responsive and modern UI

### Security Features
- 🔒 JWT-based authentication
- 🔒 HTTP-only, Secure, and SameSite cookies
- 🔒 Password hashing with bcrypt (12 rounds)
- 🔒 AES encryption utility for sensitive data
- 🔒 Input validation and sanitization
- 🔒 CORS configuration
- 🔒 Environment variable protection
- 🔒 MongoDB injection prevention

### Advanced Features
- 📄 Pagination support
- 🔍 Search tasks by title/description
- 🏷️ Filter tasks by status (pending, in-progress, completed)
- 📊 Sorting options
- ⚡ Optimized API responses
- 🎨 Clean and intuitive UI/UX

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (jsonwebtoken)
- **Security:** bcrypt, crypto-js, express-validator
- **Middleware:** cookie-parser, cors

### Frontend
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **HTTP Client:** Fetch API

## 🏗️ Architecture

### System Architecture

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│                 │         │                 │         │                 │
│  Next.js        │◄───────►│  Express.js     │◄───────►│  MongoDB        │
│  Frontend       │  HTTP   │  Backend API    │  ODM    │  Database       │
│  (Port 3000)    │         │  (Port 5000)    │         │  (Cloud)        │
│                 │         │                 │         │                 │
└─────────────────┘         └─────────────────┘         └─────────────────┘
```

### Backend Architecture

```
backend/
├── src/
│   ├── controllers/       # Business logic
│   │   ├── auth.controller.js
│   │   └── task.controller.js
│   ├── middleware/        # Custom middleware
│   │   ├── auth.middleware.js
│   │   └── error.middleware.js
│   ├── models/            # Database schemas
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/            # API routes
│   │   ├── auth.routes.js
│   │   └── task.routes.js
│   ├── utils/             # Utility functions
│   │   └── encryption.js
│   └── index.js           # App entry point
└── package.json
```

### Frontend Architecture

```
frontend/
├── app/                   # Next.js App Router
│   ├── dashboard/         # Dashboard page
│   ├── login/             # Login page
│   ├── register/          # Register page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── TaskCard.tsx
│   ├── TaskForm.tsx
│   ├── Pagination.tsx
│   ├── ErrorAlert.tsx
│   └── ConfirmDialog.tsx
├── context/               # React Context
│   └── AuthContext.tsx
├── lib/                   # Utilities
│   ├── api.ts             # API client
│   └── utils.ts
└── package.json
```

### Authentication Flow

```
1. User Registration/Login
   ↓
2. Server validates credentials
   ↓
3. JWT token generated
   ↓
4. Token stored in HTTP-only cookie
   ↓
5. Client includes cookie in requests
   ↓
6. Server validates token via middleware
   ↓
7. Protected resources accessed
```

## 📦 Prerequisites

Before running this application, ensure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)
- **Git** (for cloning the repository)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd task-manager
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (see Environment Variables section)
# Copy .env.example to .env and fill in values
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install
```

## 🔐 Environment Variables

### Backend (.env)

Create a `.env` file in the `backend` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# Encryption
ENCRYPTION_KEY=your-32-character-encryption-key!

# CORS
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env.local)

Create a `.env.local` file in the `frontend` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Environment Variable Descriptions

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Backend server port | `5000` |
| `NODE_ENV` | Environment mode | `development` or `production` |
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://...` |
| `JWT_SECRET` | Secret key for JWT signing | Random 32+ character string |
| `JWT_EXPIRES_IN` | JWT token expiration | `7d`, `24h`, `30m` |
| `ENCRYPTION_KEY` | Key for AES encryption | 32-character string |
| `CORS_ORIGIN` | Allowed frontend origin | `http://localhost:3000` |
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:5000/api` |

### Generating Secure Keys

```bash
# Generate JWT_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Generate ENCRYPTION_KEY
node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"
```

## 🚀 Running the Application

### Development Mode

#### Option 1: Run Both Servers Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

#### Option 2: Run from Root (if scripts configured)

```bash
# Install concurrently globally
npm install -g concurrently

# Run both servers
npm run dev
```

### Production Mode

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

### Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health

## 📚 API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API reference including:
- Authentication endpoints
- Task management endpoints
- Request/response examples
- Error handling
- Status codes

## 📁 Project Structure

### Key Files and Their Purpose

#### Backend

| File | Purpose |
|------|---------|
| `src/index.js` | Express app initialization and MongoDB connection |
| `src/controllers/auth.controller.js` | Authentication logic (register, login, logout) |
| `src/controllers/task.controller.js` | Task CRUD operations |
| `src/middleware/auth.middleware.js` | JWT verification middleware |
| `src/middleware/error.middleware.js` | Global error handling |
| `src/models/User.js` | User schema with password hashing |
| `src/models/Task.js` | Task schema with validation |
| `src/routes/auth.routes.js` | Authentication routes with validation |
| `src/routes/task.routes.js` | Task routes with validation |
| `src/utils/encryption.js` | AES encryption utilities |

#### Frontend

| File | Purpose |
|------|---------|
| `app/layout.tsx` | Root layout with AuthProvider |
| `app/page.tsx` | Landing page |
| `app/login/page.tsx` | Login page with form validation |
| `app/register/page.tsx` | Registration page |
| `app/dashboard/page.tsx` | Main dashboard with task management |
| `context/AuthContext.tsx` | Authentication state management |
| `lib/api.ts` | API client with error handling |
| `components/TaskCard.tsx` | Individual task display |
| `components/TaskForm.tsx` | Task creation/editing form |
| `components/Pagination.tsx` | Pagination controls |

## 🔒 Security Features

### Implemented Security Measures

1. **Authentication & Authorization**
   - JWT-based stateless authentication
   - HTTP-only cookies prevent XSS attacks
   - Secure and SameSite flags for CSRF protection
   - Token expiration and refresh mechanism

2. **Password Security**
   - bcrypt hashing with 12 salt rounds
   - Passwords never stored in plain text
   - Password field excluded from queries by default

3. **Input Validation**
   - express-validator for all inputs
   - Mongoose schema validation
   - XSS prevention through sanitization
   - SQL/NoSQL injection prevention

4. **Data Encryption**
   - AES encryption utility available
   - Environment variables for sensitive data
   - Secure key management

5. **API Security**
   - CORS configuration
   - Rate limiting ready
   - Request size limits (10kb)
   - Proper HTTP status codes

6. **Error Handling**
   - Centralized error middleware
   - No sensitive data in error messages
   - Proper logging (production-ready)

## 🚢 Deployment

### Backend Deployment (Render/Railway)

1. **Create account** on Render or Railway
2. **Connect GitHub repository**
3. **Configure environment variables**
4. **Set build command:** `npm install`
5. **Set start command:** `npm start`
6. **Deploy**

### Frontend Deployment (Vercel)

1. **Create account** on Vercel
2. **Import GitHub repository**
3. **Configure environment variables**
4. **Set framework preset:** Next.js
5. **Deploy**

### Post-Deployment

1. Update `CORS_ORIGIN` in backend .env
2. Update `NEXT_PUBLIC_API_URL` in frontend .env
3. Test all endpoints
4. Monitor logs for errors

## 🧪 Testing

### Manual Testing Checklist

- [ ] User registration with validation
- [ ] User login with correct/incorrect credentials
- [ ] JWT token stored in cookies
- [ ] Protected routes redirect to login
- [ ] Create task
- [ ] Read tasks with pagination
- [ ] Update task
- [ ] Delete task
- [ ] Filter tasks by status
- [ ] Search tasks by title
- [ ] Logout functionality

### API Testing with cURL

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for cURL examples.

## 🤝 Contributing

This is a technical assessment project. For production use:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

This project is created for educational and assessment purposes.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername]
- Email: your.email@example.com

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Express.js community
- MongoDB for the database solution
- Tailwind CSS for styling utilities

---

**Note:** This application was built as part of a Full Stack Developer Technical Assessment demonstrating proficiency in modern web development, security practices, and deployment strategies.
