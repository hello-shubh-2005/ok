import dotenv from 'dotenv';

dotenv.config();

export default {
  // Server
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173',

  // Database
  MONGO_URI: process.env.MONGO_URI || 'mongodb+srv://jadhavshubham304050_db_user:Shubham123@cluster0.e9p0cn6.mongodb.net/mockmate=Cluster0',

  // JWT
  JWT_SECRET: process.env.JWT_SECRET || 'Shubham2005',
  JWT_EXPIRE: process.env.JWT_EXPIRE || '7d',

  // Gemini AI
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,

  // Email
  EMAIL_SERVICE: process.env.EMAIL_SERVICE || 'gmail',
  EMAIL_USER: process.env.EMAIL_USER,
  EMAIL_PASS: process.env.EMAIL_PASS,

  // CORS
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',
};