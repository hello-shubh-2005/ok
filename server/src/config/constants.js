export const API_ROUTES = {
  AUTH: '/api/auth',
  USERS: '/api/users',
  INTERVIEWS: '/api/interviews',
  PRACTICE: '/api/practice',
  RESUME: '/api/resume',
  ANALYTICS: '/api/analytics',
};

export const JWT_CONFIG = {
  EXPIRY: process.env.JWT_EXPIRE || '7d',
  SECRET: process.env.JWT_SECRET || 'default-secret-key',
};

export const RESPONSE_MESSAGES = {
  SUCCESS: 'Operation successful',
  ERROR: 'An error occurred',
  UNAUTHORIZED: 'Unauthorized access',
  NOT_FOUND: 'Resource not found',
  VALIDATION_ERROR: 'Validation failed',
};