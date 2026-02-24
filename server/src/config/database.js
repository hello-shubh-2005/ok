import mongoose from 'mongoose';
import config from './env.js';
import { logger } from '../utils/logger.js';

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    logger.success('MongoDB connected successfully');
    logger.success(`Database: ${mongoose.connection.name}`);

    return mongoose.connection;
  } catch (error) {
    logger.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;