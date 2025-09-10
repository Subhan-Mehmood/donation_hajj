// routes/donation.routes.js

const express = require('express');
const router = express.Router();
const { createCheckoutSession, verifySession,GetHistory } = require('../controllers/donation.controller');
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



module.exports = router;
