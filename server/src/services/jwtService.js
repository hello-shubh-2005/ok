import jwt from 'jsonwebtoken';
import config from '../config/env.js';
import { logger } from '../utils/logger.js';

export const generateToken = (userId, expiresIn = config.JWT_EXPIRE) => {
  try {
    const token = jwt.sign({ userId }, config.JWT_SECRET, { expiresIn });
    return token;
  } catch (error) {
    logger.error(`Token generation error: ${error.message}`);
    throw error;
  }
};

export const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    return decoded;
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('Token has expired');
    }
    if (error.name === 'JsonWebTokenError') {
      throw new Error('Invalid token');
    }
    throw error;
  }
};

export const decodeToken = (token) => {
  try {
    return jwt.decode(token);
  } catch (error) {
    logger.error(`Token decode error: ${error.message}`);
    return null;
  }
};

export default {
  generateToken,
  verifyToken,
  decodeToken,
};