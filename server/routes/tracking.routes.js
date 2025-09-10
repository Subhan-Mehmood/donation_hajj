// routes/tracking.routes.js
const express = require("express");
const {
  createStatusUpdate,
  getDonorUpdates,
} = require("../controllers/tracking.controller");
const authMiddleware = require('../Middlewares/Auth/Auth')

const router = express.Router();

// Create a new status update (Admin only)
router.post("/updatestatus",authMiddleware.AuthMiddleware , createStatusUpdate);

// Get all updates for a donor
router.get("/status/:donorId",authMiddleware.AuthMiddlewareDonor, getDonorUpdates);

module.exports = router;
