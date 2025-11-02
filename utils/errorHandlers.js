/**
 * Error handlers utility
 * Sets up global error handlers for the application
 * 
 * @module utils/errorHandlers
 */

/**
 * Sets up global error handlers
 * @param {Object} logger - Logger instance
 */
const setupErrorHandlers = (logger) => {
  process.on('uncaughtException', (err) => {
    logger.fatal({ err, stack: err.stack }, 'UNCAUGHT EXCEPTION');
    process.exit(1);
  });

  process.on('unhandledRejection', (err) => {
    logger.fatal({ err, stack: err.stack }, 'UNHANDLED REJECTION');
    process.exit(1);
  });
};

/**
 * Sets up graceful shutdown handlers
 * @param {Object} server - Express server instance
 * @param {Object} logger - Logger instance
 */
const setupGracefulShutdown = (server, logger) => {
  let shutdownInProgress = false;

  const gracefulShutdown = (signal) => {
    if (shutdownInProgress) {
      logger.warn('Shutdown already in progress, forcing exit');
      process.exit(1);
      return;
    }

    shutdownInProgress = true;
    logger.info({ signal }, 'Received shutdown signal, closing server gracefully');

    // Stop accepting new connections
    server.close(() => {
      logger.info('Server closed successfully');
      
      // Flush logs before exiting
      if (logger.flush) {
        logger.flush();
      }
      
      process.exit(0);
    });

    // Handle active connections - close them after a delay
    server.closeAllConnections?.();

    // Force shutdown after 10 seconds
    setTimeout(() => {
      logger.error('Forced shutdown after timeout');
      process.exit(1);
    }, 10000);
  };

  // Handle SIGTERM (used by process managers, containers)
  process.on('SIGTERM', () => {
    logger.info('SIGTERM signal received');
    gracefulShutdown('SIGTERM');
  });

  // Handle SIGINT (Ctrl+C in terminal)
  process.on('SIGINT', () => {
    logger.info('SIGINT signal received');
    gracefulShutdown('SIGINT');
  });

  // Log on process exit (for debugging)
  process.on('exit', (code) => {
    logger.info({ exitCode: code }, 'Process exiting');
  });
};

module.exports = {
  setupErrorHandlers,
  setupGracefulShutdown,
};

