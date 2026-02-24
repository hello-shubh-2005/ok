console.log("MONGO_URI:", process.env.MONGO_URI);

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import compression from 'compression';
import dotenv from 'dotenv';
import helmet from 'helmet';
import connectDB from './config/database.js';
import corsOptions from './config/cors.js';
import config from './config/env.js';
import { logger } from './utils/logger.js';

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

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Security middleware
app.use(helmet());

// Body parser middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Compression middleware
app.use(compression());

// CORS middleware
app.use(cors(corsOptions));

// Connect to database
connectDB();

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    environment: config.NODE_ENV,
    uptime: process.uptime(),
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

// Welcome endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Interview.AI API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      auth: '/api/auth',
      interviews: '/api/interviews',
      aptitude: '/api/aptitude',
      games: '/api/games',
      resume: '/api/resume',
      analytics: '/api/analytics',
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

const server = app.listen(PORT, () => {
  logger.success('╔═══════════════════════════════════════════════════╗');
  logger.success('║                                                   ║');
  logger.success('║     🚀 Interview.AI Server Started Successfully 🚀     ║');
  logger.success('║                                                   ║');
  logger.success('╚═══════════════════════════════════════════════════╝');
  logger.success(`\n📍 Server URL: http://localhost:${PORT}`);
  logger.success(`📊 API Base: http://localhost:${PORT}/api`);
  logger.success(`🏥 Health: http://localhost:${PORT}/api/health`);
  logger.success(`\n✅ Database: Connected`);
  logger.success(`🌍 CORS Origin: ${config.FRONTEND_URL}`);
  logger.success(`⚙️  Environment: ${config.NODE_ENV}`);
  logger.success(`🤖 Gemini AI: ${config.GEMINI_API_KEY ? '✓ Configured' : '✗ Not configured'}`);
  logger.success(`\n📚 Available Routes:`);
  logger.success(`   - /api/auth (Authentication)`);
  logger.success(`   - /api/users (User Management)`);
  logger.success(`   - /api/interviews (Mock Interviews)`);
  logger.success(`   - /api/aptitude (Aptitude Practice)`);
  logger.success(`   - /api/games (Interactive Games)`);
  logger.success(`   - /api/resume (Resume Builder)`);
  logger.success(`   - /api/analytics (Analytics)`);
  logger.success(`   - /api/ai (AI Features)\n`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.warn('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    logger.success('HTTP server closed');
    mongoose.connection.close();
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.warn('SIGINT signal received: closing HTTP server');
  server.close(() => {
    logger.success('HTTP server closed');
    mongoose.connection.close();
    process.exit(0);
  });
});

// Handle unhandled rejections
process.on('unhandledRejection', (reason, promise) => {
  logger.error(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error(`Uncaught Exception: ${error.message}`);
  process.exit(1);
});

export default app;