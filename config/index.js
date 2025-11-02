/**
 * Configuration module
 * Manages all environment variables and application configuration
 * 
 * @module config
 */

require('dotenv').config();

/**
 * Application configuration
 * Validates and exports all configuration values
 */
const config = {
  server: {
    port: parseInt(process.env.PORT, 10) || 3000,
  },
  ingest: {
    url: process.env.INGEST_URL || 'https://httpbin.org/post',
    timeout: parseInt(process.env.REQUEST_TIMEOUT_MS, 10) || 8000,
  },
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    logsDir: 'logs',
    logFile: 'app.log',
  },
};

// Validate port configuration
if (isNaN(config.server.port) || config.server.port < 1 || config.server.port > 65535) {
  console.error(`Invalid PORT configuration: ${config.server.port}`);
  process.exit(1);
}

module.exports = config;

