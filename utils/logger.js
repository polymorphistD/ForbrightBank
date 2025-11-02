/**
 * Logger utility module
 * Sets up Pino logger with file and console output
 * 
 * @module utils/logger
 */

const pino = require('pino');
const fs = require('fs');
const path = require('path');
const config = require('../config');

/**
 * Creates the logs directory if it doesn't exist
 */
const ensureLogsDirectory = () => {
  const logsDir = path.join(__dirname, '..', config.logging.logsDir);
  try {
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }
    return logsDir;
  } catch (err) {
    console.error('Failed to create logs directory:', err);
    process.exit(1);
  }
};

/**
 * Initializes and returns the logger instance
 * @returns {Object} Pino logger instance
 */
const createLogger = () => {
  const logsDir = ensureLogsDirectory();
  const logFile = path.join(logsDir, config.logging.logFile);

  return pino(
    { level: config.logging.level },
    pino.multistream([
      { stream: pino.destination(logFile) }, // Write to file
      { stream: process.stdout } // Also write to console
    ])
  );
};

const logger = createLogger();

module.exports = logger;

