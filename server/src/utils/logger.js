const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

export const logger = {
  success: (message) => {
    console.log(`${colors.green}✓ ${message}${colors.reset}`);
  },
  error: (message) => {
    console.error(`${colors.red}✗ ${message}${colors.reset}`);
  },
  warn: (message) => {
    console.warn(`${colors.yellow}⚠ ${message}${colors.reset}`);
  },
  info: (message) => {
    console.log(`${colors.blue}ℹ ${message}${colors.reset}`);
  },
  debug: (message) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`${colors.cyan}◆ ${message}${colors.reset}`);
    }
  },
};

export default logger;