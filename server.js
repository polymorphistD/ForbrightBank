/**
 * ForbrightBank Onboarding Server
 * 
 * Main entry point for the onboarding proxy server.
 * Coordinates application startup, middleware, and routes.
 * 
 * @module server
 */

const express = require('express');
const config = require('./config');
const logger = require('./utils/logger');
const { setupErrorHandlers, setupGracefulShutdown } = require('./utils/errorHandlers');
const requestLogger = require('./middleware/requestLogger');
const healthRoutes = require('./routes/health');
const onboardingRoutes = require('./routes/onboarding');

const app = express();

// Middleware
app.use(express.json());
app.use(requestLogger(logger));

// Routes
app.use('/', healthRoutes);
app.use('/', onboardingRoutes);

// Setup error handlers
setupErrorHandlers(logger);

// Start server
const server = app.listen(config.server.port, () => {
  logger.info({ port: config.server.port, ingestUrl: config.ingest.url }, 'server_started');
});

// Server error handler
server.on('error', (err) => {
  logger.error({ err, stack: err.stack }, 'SERVER LISTEN ERROR');
  process.exit(1);
});

// Setup graceful shutdown
setupGracefulShutdown(server, logger);

module.exports = app;
