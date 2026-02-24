# 🎯 Interview.AI - Complete MERN Implementation

[![MERN Stack](https://img.shields.io/badge/MERN-MongoDB%20%7C%20Express%20%7C%20React%20%7C%20Node-green?style=for-the-badge)](https://mern.io)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active%20Development-brightgreen?style=for-the-badge)](https://github.com)

AI-powered interview preparation platform built with MERN stack. Provides real-time AI mock interviews, intelligent question generation, aptitude practice, resume building, and comprehensive analytics.

## 📸 Features Overview

### 🎯 Core Interview Features
- **AI Mock Interviews** - Real-time voice interviews with AI feedback
- **Multiple Interviewers** - Different AI personalities with unique traits
- **Performance Scoring** - Technical, communication, confidence, and problem-solving metrics
- **Recording & Playback** - Review and improve from recorded sessions
- **Multiple Interview Types** - Technical, Behavioral, HR, System Design

### 📚 Learning Modules
- **Aptitude Arena** - 1000+ practice questions (Quantitative, Verbal, Logical)
- **Soft Skills Training** - Communication, Confidence, Body Language
- **Interactive Games** - 6 gamified learning modules
- **HR Interview Coach** - 50+ HR questions with AI evaluation
- **Interview Resources** - 30+ PDF guides and study materials

### 💼 Career Tools
- **Resume Builder** - ATS-optimized resume creation with templates
- **Dream Company Station** - Company-specific preparation
- **Placement Drives** - Live job opportunities tracking
- **Analytics Dashboard** - Detailed performance insights
- **Time Machine** - AI-powered future success predictions

### 🤖 AI/GenAI Features
- **Question Generation** - Dynamic interview question creation
- **Performance Analysis** - AI-powered feedback and suggestions
- **ATS Optimization** - Resume analysis and improvement
- **Answer Evaluation** - HR question response grading
- **Predictive Analytics** - Success probability estimation

## 🛠️ Tech Stack

### Frontend
```
React 18 + Vite
React Router v6
Zustand (State Management)
Axios (HTTP Client)
TailwindCSS + Custom CSS
Lucide React Icons
React Hot Toast (Notifications)
```

### Backend
```
Node.js + Express.js
MongoDB + Mongoose
JWT Authentication
Gemini AI Integration
Multer (File Upload)
Express Rate Limiter
Helmet (Security)
CORS
```

### Development Tools
```
Nodemon
ESLint
Prettier
Jest (Testing)
```

## 📋 Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **MongoDB** (Local or MongoDB Atlas)
- **Gemini API Key** (Google AI)

## 🚀 Quick Start

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/Interview.AI.git
cd Interview.AI
```

### 2. Setup Backend

```bash
cd server
npm install
cp .env.example .env

# Configure .env with:
# - MongoDB URI
# - JWT Secret
# - Gemini API Key
# - Frontend URL

npm run dev
```

### 3. Setup Frontend

```bash
cd client
npm install
cp .env.example .env

# Configure .env with:
# - VITE_API_BASE_URL=http://localhost:5000/api

npm run dev
```

Server runs on: `http://localhost:5000`
Client runs on: `http://localhost:5173`

## 📁 Project Structure

```
Interview.AI/
├── server/                    # Node.js + Express Backend
│   ├── src/
│   │   ├── config/           # Database, CORS, Environment
│   │   ├── controllers/      # Business logic
│   │   ├── models/           # MongoDB schemas
│   │   ├── routes/           # API endpoints
│   │   ├── services/         # AI, Email, Upload services
│   │   ├── middlewares/      # Auth, Validation, Error handling
│   │   ├── utils/            # Helpers, Validators, Errors
│   │   ├── data/             # Static data, Seeds
│   │   └── index.js          # Entry point
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── client/                    # React + Vite Frontend
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── services/         # API services
│   │   ├── stores/           # Zustand stores
│   │   ├── styles/           # CSS files
│   │   ├── utils/            # Utility functions
│   │   ├── App.jsx           # Main app router
│   │   └── main.jsx          # Entry point
│   ├── .env.example
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   └── README.md
│
├── .gitignore
├── README.md
└── LICENSE
```

## 🔐 Environment Variables

### Server (.env)

```bash
# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Database
MONGODB_URI=mongodb://localhost:27017/interview-ai

# JWT
JWT_SECRET=your-super-secret-key
JWT_EXPIRE=7d

# Gemini AI
GEMINI_API_KEY=your-gemini-api-key

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Client (.env)

```bash
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=Interview.AI
```

## 📖 API Documentation

### Authentication
```
POST   /api/auth/register      - Register user
POST   /api/auth/login         - Login user
GET    /api/auth/profile       - Get profile (protected)
```

### Interviews
```
GET    /api/interviews         - List interviews
POST   /api/interviews         - Create interview
GET    /api/interviews/:id     - Get interview
POST   /api/interviews/:id/analyze - Analyze session
```

### Aptitude
```
GET    /api/aptitude/topics/:category - Get topics
POST   /api/aptitude/submit    - Submit answers
GET    /api/aptitude/progress  - Get progress
```

### Resume
```
GET    /api/resume             - List resumes
POST   /api/resume             - Create resume
PUT    /api/resume/:id         - Update resume
POST   /api/resume/:id/analyze - Analyze ATS
```

### Analytics
```
GET    /api/analytics/dashboard - Dashboard stats
GET    /api/analytics/detailed  - Detailed analytics
GET    /api/analytics/reports   - Generate reports
```

## 🎨 UI Features

- **Modern Light Green Design** - Professional and inviting
- **Fully Responsive** - Mobile, Tablet, Desktop
- **Dark Mode Support** - Toggle theme
- **Card-Based Layout** - Dashboard with feature cards
- **Smooth Animations** - Delightful user experience
- **Accessibility** - WCAG compliant

## 📊 Database Models

- **User** - User accounts and profiles
- **Interview** - Interview sessions
- **Interviewer** - AI interviewer personalities
- **Aptitude** - Aptitude practice records
- **Resume** - User resumes
- **SoftSkill** - Soft skills progress
- **Game** - Game scores and progress
- **PlacementDrive** - Job opportunities
- **Feedback** - Interview feedback

## 🔒 Security Features

- ✅ JWT Authentication
- ✅ Password Hashing (bcryptjs)
- ✅ CORS Protection
- ✅ Rate Limiting
- ✅ Input Validation
- ✅ Environment Variables
- ✅ Helmet Security Headers
- ✅ SQL Injection Prevention

## 🧪 Testing

```bash
# Server tests
cd server && npm test

# Client tests
cd client && npm test
```

## 📈 Performance

- **Frontend:** Vite for fast builds, React optimization
- **Backend:** Express middleware optimization, MongoDB indexing
- **Caching:** Browser caching, API response caching
- **Compression:** Gzip compression enabled

## 🚀 Deployment

### Backend Deployment

```bash
# Build
npm run build

# Deploy to Render/Heroku
git push heroku main
```

### Frontend Deployment

```bash
# Build
npm run build

# Deploy to Vercel/Netlify
npm run preview
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 📝 License

MIT License - see [LICENSE](LICENSE) file for details

## 🙋 Support

- 📧 Email: support@interview.ai
- 📚 Documentation: [Wiki](https://github.com/yourusername/Interview.AI/wiki)
- 🐛 Report Issues: [GitHub Issues](https://github.com/yourusername/Interview.AI/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/Interview.AI/discussions)

## 🎯 Roadmap

- [ ] Real-time audio transcription
- [ ] Mobile app (React Native)
- [ ] Video recording storage
- [ ] Advanced analytics dashboard
- [ ] Company-specific question banks
- [ ] Integration with job boards
- [ ] Live coding environment
- [ ] Peer interview matching

## 📊 Statistics

- **1000+** Aptitude Questions
- **6** Interactive Games
- **50+** HR Interview Questions
- **30+** Learning Resources
- **6** Major Companies
- **Multiple** AI Interviewers

## ⭐ Acknowledgments

- Gemini AI for intelligent features
- MongoDB for robust database
- React community for amazing tools
- All contributors and users

---

**Made with ❤️ for aspiring professionals**

[⬆ Back to top](#-interviewai---complete-mern-implementation)