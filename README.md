
# AI-powered Placement Prep Platform (MERN)

A full-stack AI-powered placement preparation platform built with the MERN stack (MongoDB, Express, React, Node). This project provides user authentication, personalized AI-driven mock interviews and feedback, coding practice, and progress tracking to help students prepare for technical interviews.

Table of contents
- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Installation](#installation)
  - [Prerequisites](#prerequisites)
  - [Set up server](#set-up-server)
  - [Set up client](#set-up-client)
  - [Run (development)](#run-development)
- [Environment Variables](#environment-variables)
  - [Server .env.example](#server-envexample)
  - [Client .env.example](#client-envexample)
- [API Endpoints (summary)](#api-endpoints-summary)
- [Scripts (recommended)](#scripts-recommended)
- [Contributing](#contributing)
- [Deployment Suggestions](#deployment-suggestions)
- [License](#license)

## Project overview
This repository implements an AI-based placement preparation platform where users can:
- Register and manage profiles
- Practice coding problems and get automated feedback
- Take AI-powered mock interviews (text/voice) with instant feedback and suggested improvements
- Track progress and analytics
- Admins can manage content, users, and review analytics

The architecture is separated into:
- client/ — React frontend (SPA)
- server/ — Node.js + Express REST API with MongoDB

## Features
- User authentication (signup, login, JWT)
- Role-based access control (user, admin)
- AI-powered mock interviews (text/voice) and feedback (OpenAI or similar)
- Coding practice with problem lists and submissions
- Progress tracking and user analytics
- Real-time features (chat/interview) using WebSockets (e.g., socket.io)
- Resume builder and interview scheduling (optional modules)
- Admin dashboard for content & user management
- File uploads (profile images, resumes) using multer or similar

## Tech stack
- Frontend
  - React (Create React App or Vite)
  - React Router
  - State management: Context API or Redux
  - HTTP: axios or fetch
  - Styling: CSS / SASS / Tailwind CSS / Bootstrap
- Backend
  - Node.js, Express
  - MongoDB (Mongoose)
  - Authentication: bcryptjs, jsonwebtoken
  - Realtime: socket.io (optional)
  - File uploads: multer
  - Environment config: dotenv
  - AI / NLP: OpenAI (or another provider) for mock interview & feedback
- Dev tooling
  - nodemon, concurrently
  - ESLint, Prettier (recommended)
- Deployment
  - Client: Vercel / Netlify / Static hosting
  - Server: Heroku / Render / AWS / DigitalOcean
  - Database: MongoDB Atlas

## Folder structure
Below is a recommended, explicit folder structure including important sub-files for both client and server.

```
.
├── README.md
├── package.json           # (optional root scripts)
├── .gitignore
├── client/
│   ├── package.json
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── index.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api/
│   │   │   └── api.js             # axios instance + interceptors
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── Interview/
│   │   │   │   ├── MockInterview.jsx
│   │   │   │   └── InterviewPlayer.jsx
│   │   │   ├── Dashboard/
│   │   │   │   └── UserDashboard.jsx
│   │   │   └── UI/
│   │   │       ├── Header.jsx
│   │   │       └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Problems.jsx
│   │   │   └── AdminPanel.jsx
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   ├── userService.js
│   │   │   └── interviewService.js
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   ├── utils/
│   │   │   └── validators.js
│   │   └── styles/
│   │       └── main.css
│   └── .env
├── server/
│   ├── package.json
│   ├── src/
│   │   ├── server.js              # or app.js — Express app + server bootstrap
│   │   ├── config/
│   │   │   └── db.js              # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── userController.js
│   │   │   ├── interviewController.js
│   │   │   └── problemController.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Interview.js
│   │   │   └── Problem.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   ├── interviewRoutes.js
│   │   │   └── problemRoutes.js
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js
│   │   │   └── errorMiddleware.js
│   │   ├── utils/
│   │   │   ├── aiClient.js        # OpenAI / AI provider wrapper
│   │   │   └── mailer.js
│   │   └── uploads/               # for multer temporary storage
│   ├── .env
│   └── README-server.md
└── docs/                          # optional
    └── api-spec.md
```

Notes:
- The tree is illustrative: rename `server/src/server.js` to `app.js` as you prefer.
- Keep .env files out of version control.

## Installation

### Prerequisites
- Node.js (>= 16)
- npm or yarn
- MongoDB instance (local or MongoDB Atlas)
- OpenAI account / API key (or other AI provider) if using AI features

### Set up server
1. Open terminal
2. cd server
3. npm install
4. Create `.env` (see example below)
5. Run server in development:
   - With nodemon: npx nodemon src/server.js
   - If you have script: npm run dev

### Set up client
1. Open terminal
2. cd client
3. npm install
4. Create `.env` (see example below)
5. Run client:
   - npm start
   - or npm run dev (if using Vite)

### Run both (recommended)
Option A — separate terminals:
- Terminal 1: cd server && npm run dev
- Terminal 2: cd client && npm start

Option B — root concurrently script (if defined in root package.json):
- npm run dev
(Adjust scripts according to your repository setup.)

## Environment variables

### Server .env.example
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/your_db?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxx
EMAIL_SERVICE=Gmail
EMAIL_USER=youremail@example.com
EMAIL_PASS=your-email-password
FRONTEND_URL=http://localhost:3000
```

### Client .env.example
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_OPENAI_KEY=sk-xxxxxxxxxxxxxxxx   # only if you call OpenAI from client (not recommended)
REACT_APP_GOOGLE_CLIENT_ID=<google-client-id> # optional for social login
```
Security note: Prefer server-side calls to AI providers for secrets — avoid embedding secret keys in the client.

## API Endpoints (summary)
Below are common endpoints you should implement / document in server routes:

- POST /api/auth/register — Register a new user
- POST /api/auth/login — Authenticate and receive JWT
- GET /api/users/me — Get current user (protected)
- PUT /api/users/:id — Update user profile
- GET /api/problems — List coding problems
- GET /api/problems/:id — Get a problem
- POST /api/problems/:id/submit — Submit a solution
- POST /api/interviews/start — Start a mock interview (calls AI)
- POST /api/interviews/feedback — Get AI feedback for an interview
- Admin routes: /api/admin/* for managing content and users

Add proper API documentation (Swagger / Postman collection) as next step.

## Scripts (recommended examples)
Add these to server/package.json and client/package.json as appropriate.

Server package.json (example):
```json
{
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  }
}
```

Client package.json (example):
```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test"
  }
}
```

Root (optional) to run both with concurrently:
```json
{
  "scripts": {
    "dev": "concurrently \"npm:start --prefix server\" \"npm:start --prefix client\""
  }
}
```

## Contributing
- Fork the repo
- Create a feature branch: git checkout -b feat/your-feature
- Commit changes: git commit -m "feat: add ..."
- Push: git push origin feat/your-feature
- Open a PR with a clear description and screenshots (if applicable)

Please run linting and tests locally before opening PRs.

## Deployment suggestions
- Build client using `npm run build` and serve static files from server (Express static) OR deploy client separately (Vercel/Netlify).
- Host server on Render / Heroku / AWS with environment variables set.
- Use MongoDB Atlas for production DB.
- Use HTTPS and secure JWT cookies or secure storage for tokens.
- Monitor logs and set up backups for the database.

## Troubleshooting
- Common errors:
  - CORS issues: ensure server has proper CORS config and FRONTEND_URL is allowed.
  - DB connection errors: double-check MONGO_URI and network access on MongoDB Atlas.
  - AI provider failures: verify API quota/keys and make calls server-side when possible.

## What's next (suggestions)
- Add a Postman collection or Swagger for API reference
- Add unit/integration tests (Jest, Supertest)
- Add CI/CD (GitHub Actions) to run tests and auto-deploy
- Add docs for database models and detailed component structure

## License
Specify your license (e.g., MIT) or add LICENSE file.
