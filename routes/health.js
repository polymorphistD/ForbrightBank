/**
 * Health check routes
 * 
 * @module routes/health
 */

const express = require('express');
const router = express.Router();

/**
 * GET /healthz
 * Health check endpoint for monitoring and load balancers
 */
router.get('/healthz', (_req, res) => {
  res.status(200).json({ ok: true });
});

module.exports = router;

