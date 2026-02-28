import express from 'express';
import { createServer } from 'http';
import mongoose from 'mongoose';
import cors from 'cors';
import compression from 'compression';
import dotenv from 'dotenv';
import helmet from 'helmet';
import connectDB from './config/database.js';
import corsOptions from './config/cors.js';
import config from './config/env.js';
import { logger } from './utils/logger.js';
import { initializeSocket } from './sockets/socketHandler.js';

// Import all routes
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import interviewRoutes from './routes/interviews.js';
import interviewerRoutes from './routes/interviewers.js';
import aptitudeRoutes from './routes/aptitude.js';
import softskillsRoutes from './routes/softskills.js';
import gamesRoutes from './routes/games.js';
import resumeRoutes from './routes/resume.js';
import companyRoutes from './routes/companies.js';
import placementRoutes from './routes/placements.js';
import analyticsRoutes from './routes/analytics.js';
import hrCoachRoutes from './routes/hrcoach.js';
import aiRoutes from './routes/ai.js';
import resourcesRoutes from './routes/resources.js';
import chatbotRoutes from './routes/chatbot.js';
import skillRoutes from './routes/skills.js';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const httpServer = createServer(app);

// Initialize Socket.io
const io = initializeSocket(httpServer);

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));

// Body parser middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Compression middleware
app.use(compression());

// CORS middleware
app.use(cors(corsOptions));

// Static file serving for uploads
app.use('/uploads', express.static('uploads'));

// Connect to database
connectDB();

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'MockMate API is running',
    timestamp: new Date().toISOString(),
    environment: config.NODE_ENV,
    uptime: process.uptime(),
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    socketio: io ? 'active' : 'inactive',
  });
});

// Welcome endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to MockMate API - AI-Powered Placement Preparation Platform',
    version: '2.0.0',
    endpoints: {
      health: '/api/health',
      auth: '/api/auth',
      interviews: '/api/interviews',
      chatbot: '/api/chatbot',
      skills: '/api/skills',
      aptitude: '/api/aptitude',
      resume: '/api/resume',
      analytics: '/api/analytics',
      ai: '/api/ai',
    },
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/interviews', interviewRoutes);
app.use('/api/interviewers', interviewerRoutes);
app.use('/api/aptitude', aptitudeRoutes);
app.use('/api/softskills', softskillsRoutes);
app.use('/api/games', gamesRoutes);
app.use('/api/resume', resumeRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/placements', placementRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/hrcoach', hrCoachRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/resources', resourcesRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/skills', skillRoutes);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl,
    method: req.method,
    timestamp: new Date().toISOString(),
  });
});

// Global error handler
app.use((err, req, res, next) => {
  logger.error(err.message);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  res.status(statusCode).json({
    success: false,
    message,
    statusCode,
    path: req.originalUrl,
    timestamp: new Date().toISOString(),
    ...(config.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// Start server
const PORT = config.PORT || 5000;

httpServer.listen(PORT, () => {
  logger.success('╔══════════════════════════════════════════════════════════╗');
  logger.success('║                                                          ║');
  logger.success('║   🚀 MockMate Server Started Successfully               ║');
  logger.success('║   AI-Powered Placement Preparation Platform              ║');
  logger.success('║                                                          ║');
  logger.success('╚══════════════════════════════════════════════════════════╝');
  logger.success(`\n📍 Server URL: http://localhost:${PORT}`);
  logger.success(`📊 API Base: http://localhost:${PORT}/api`);
  logger.success(`🏥 Health: http://localhost:${PORT}/api/health`);
  logger.success(`🔌 Socket.IO: Active`);
  logger.success(`\n✅ Database: Connecting...`);
  logger.success(`🌍 CORS: ${config.FRONTEND_URL}`);
  logger.success(`⚙️  Environment: ${config.NODE_ENV}`);
  logger.success(`🤖 Gemini AI: ${config.GEMINI_API_KEY ? '✓ Configured' : '✗ Not configured'}`);
  logger.success(`\n📚 Routes: auth, users, interviews, chatbot, skills, aptitude, resume, analytics, ai, hrcoach, placements, companies\n`);
});

// Graceful shutdown
const gracefulShutdown = (signal) => {
  logger.warn(`${signal} signal received: closing server`);
  httpServer.close(() => {
    logger.success('HTTP server closed');
    mongoose.connection.close();
    process.exit(0);
  });
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('unhandledRejection', (reason, promise) => {
  logger.error(`Unhandled Rejection: ${reason}`);
});
process.on('uncaughtException', (error) => {
  logger.error(`Uncaught Exception: ${error.message}`);
  process.exit(1);
});

export default app;