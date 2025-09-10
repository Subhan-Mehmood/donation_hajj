// routes/donation.routes.js

const express = require('express');
const router = express.Router();
const { createCheckoutSession, verifySession } = require('../controllers/donation.controller');
const authMiddleware = require('../Middlewares/Auth/Auth');

// ----------------------------
// CREATE CHECKOUT SESSION
// Protected route for donors
// ----------------------------
router.post(
  '/create-checkout-session',
  authMiddleware.AuthMiddlewareDonor,
  createCheckoutSession
);

// ----------------------------
// VERIFY CHECKOUT SESSION
// Protected route for donors
// ----------------------------
router.get(
  '/verify-session',
  authMiddleware.AuthMiddlewareDonor,
  verifySession
);

// 🔥 NOTE: Stripe webhook is handled directly in app.js
// Do NOT include /webhook route here to avoid conflicts

module.exports = router;
