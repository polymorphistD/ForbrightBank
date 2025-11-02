/**
 * Onboarding routes
 * Handles onboarding API endpoints
 * 
 * @module routes/onboarding
 */

const express = require('express');
const router = express.Router();
const onboardingService = require('../services/onboardingService');
const logger = require('../utils/logger');

/**
 * POST /onboarding
 * Receives onboarding data, validates it, and forwards to downstream service
 */
router.post('/onboarding', async (req, res) => {
  const { firstName, lastName, email } = req.body || {};
  const payload = { firstName, lastName, email };

  // Validate payload
  const validation = onboardingService.validatePayload(payload);
  if (!validation.valid) {
    logger.warn({ reqId: req.reqId, body: req.body }, 'validation_failed');
    return res.status(400).json({ error: validation.error });
  }

  try {
    // Forward to downstream service
    const result = await onboardingService.forwardToDownstream(payload, logger, req.reqId);

    return res.status(201).json({
      message: 'Onboarding event forwarded',
      downstreamStatus: result.status,
      downstreamOk: result.ok,
    });
  } catch (err) {
    return res.status(502).json({ error: 'Failed to forward to downstream' });
  }
});

module.exports = router;

