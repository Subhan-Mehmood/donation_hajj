// routes/donation.routes.js

const express = require('express');
const router = express.Router();
const { createCheckoutSession, verifySession,GetHistory,getDonations } = require('../controllers/donation.controller');
const authMiddleware = require('../Middlewares/Auth/Auth');


router.post(
  '/create-checkout-session',
  authMiddleware.AuthMiddlewareDonor,
  createCheckoutSession
);

router.get(
  '/verify-session',
  authMiddleware.AuthMiddlewareDonor,
  verifySession
);

router.get('/gethistory/:donorId',authMiddleware.AuthMiddlewareDonor, GetHistory)

router.get('/all',authMiddleware.AuthMiddleware,getDonations)

module.exports = router;
