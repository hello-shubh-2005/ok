export const logger = {
  info: (message) => console.log(`ℹ️  [INFO]: ${message}`),
  success: (message) => console.log(`✅ [SUCCESS]: ${message}`),
  error: (message) => console.error(`❌ [ERROR]: ${message}`),
  warn: (message) => console.warn(`⚠️  [WARN]: ${message}`),
  debug: (message) => console.log(`🐛 [DEBUG]: ${message}`),
};