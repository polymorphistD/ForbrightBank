/**
 * Request logging middleware
 * Adds request ID to each request and logs incoming requests
 * 
 * @module middleware/requestLogger
 */

const crypto = require('crypto');

/**
 * Middleware to add request ID and log incoming requests
 * @param {Object} logger - Logger instance
 * @returns {Function} Express middleware function
 */
const requestLogger = (logger) => {
  return (req, _res, next) => {
    // Generate unique request ID
    req.reqId = crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`;
    
    // Log request
    logger.info({ reqId: req.reqId, method: req.method, path: req.path }, 'request_received');
    
    next();
  };
};

module.exports = requestLogger;

