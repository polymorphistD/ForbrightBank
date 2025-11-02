/**
 * Onboarding service
 * Handles business logic for onboarding operations
 * 
 * @module services/onboardingService
 */

const config = require('../config');

/**
 * Validates email format
 * @param {string} email - Email address to validate
 * @returns {boolean} True if email is valid
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates onboarding payload
 * @param {Object} payload - Payload to validate
 * @returns {{valid: boolean, error?: string}} Validation result
 */
const validatePayload = (payload) => {
  const { firstName, lastName, email } = payload || {};

  if (!firstName || !lastName || !email) {
    return { valid: false, error: 'firstName, lastName, and email are required' };
  }

  if (!isValidEmail(email)) {
    return { valid: false, error: 'Invalid email format' };
  }

  return { valid: true };
};

/**
 * Forwards onboarding data to downstream service
 * @param {Object} payload - Payload to forward
 * @param {Object} logger - Logger instance
 * @param {string} reqId - Request ID for logging
 * @returns {Promise<Object>} Response from downstream service
 */
const forwardToDownstream = async (payload, logger, reqId) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), config.ingest.timeout);

  try {
    logger.info({ reqId, dest: config.ingest.url, payload }, 'forwarding_data');

    const resp = await fetch(config.ingest.url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const text = await resp.text().catch(() => '');
    clearTimeout(timeoutId);

    const BODY_SNIPPET_LENGTH = 200;
    logger.info(
      { reqId, status: resp.status, ok: resp.ok, bodySnippet: text.slice(0, BODY_SNIPPET_LENGTH) },
      'downstream_response'
    );

    return {
      success: true,
      status: resp.status,
      ok: resp.ok,
    };
  } catch (err) {
    clearTimeout(timeoutId);
    logger.error({ reqId, err: err.message, stack: err.stack }, 'downstream_error');
    throw err;
  }
};

module.exports = {
  validatePayload,
  forwardToDownstream,
};

