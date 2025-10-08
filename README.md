# Artiphishell Business Website

A modern business website built with the MERN stack (MongoDB, Express.js, React, Node.js) using Vite for fast development.

## 🚀 Tech Stack

### Frontend (Web)
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Material-UI** - Component library
- **React Router** - Client-side routing
- **Axios** - HTTP client

### Backend (Server)
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **Sequelize** - ORM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
artiphishell/
├── web/                 # Frontend React application
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
├── server/              # Backend Express application
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   ├── index.js         # Server entry point
│   └── package.json
├── package.json         # Root package.json
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v20.10.0 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### 1. Clone and Install Dependencies

```bash
# Install root dependencies
npm install

# Install all dependencies (web + server)
npm run install-all
```

### 2. Database Setup

1. Install PostgreSQL on your system
2. Create a database named `artiphishell_db`
3. Copy `server/env.example` to `server/.env`
4. Update database credentials in `server/.env`

### 3. Environment Variables

Create `server/.env` file with:

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=artiphishell_db
DB_USER=your_username
DB_PASSWORD=your_password

JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d

CLIENT_URL=http://localhost:5173
```

## 🚀 Running the Application

### Development Mode (Both Frontend & Backend)
```bash
npm run dev
```

### Individual Services

#### Frontend Only
```bash
npm run client
# or
cd web && npm run dev
```

#### Backend Only
```bash
npm run server
# or
cd server && npm run dev
```

### Production Mode
```bash
npm run build  # Build frontend
npm start      # Start backend
```

## 📡 API Endpoints

- `GET /` - API status
- `GET /health` - Health check

## 🌐 URLs

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

## 🔧 Available Scripts

### Root Level
- `npm run dev` - Start both frontend and backend in development mode
- `npm run server` - Start only the backend server
- `npm run client` - Start only the frontend
- `npm run build` - Build the frontend for production
- `npm start` - Start the backend in production mode
- `npm run install-all` - Install dependencies for all projects

### Web (Frontend)
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Server (Backend)
- `npm run dev` - Start with nodemon (development)
- `npm start` - Start with node (production)

## 🗄️ Database

The application uses PostgreSQL with Sequelize ORM. Make sure PostgreSQL is running and the database is created before starting the server.

## 📝 Development Notes

- Frontend runs on port 5173 (Vite default)
- Backend runs on port 5000
- CORS is configured to allow requests from the frontend
- Environment variables are loaded from `.env` file
- Database connection is tested on server startup

## 🚧 Next Steps

1. Set up database models
2. Implement authentication routes
3. Create business-specific pages
4. Add form handling
5. Implement contact functionality
6. Add admin dashboard
7. Deploy to production

## 📄 License

ISC
