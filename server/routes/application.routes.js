const express = require('express');
const router = express.Router();
const multer = require('multer');
const authMiddleware = require('../Middlewares/Auth/Auth')
const upload = multer(); // stores files in memory
const {
  submitApplication,
  getApplications,
  updateApplicationStatus,
  getApplicationFile,
  getApprovedApplications,
  getApplicationForPayment

} = require('../controllers/application.controller');

// Routes
router.post('/submit', authMiddleware.AuthMiddlewareSeeker, upload.single('idUpload'), submitApplication); // Seeker form submission
router.get('/all',  authMiddleware.AuthMiddleware, getApplications); // Admin view all
router.put('/update/:id',  authMiddleware.AuthMiddleware, updateApplicationStatus); // Admin approve/reject
router.get('/file/:id',   authMiddleware.AuthMiddleware,getApplicationFile); // Get application file
router.get('/approved',  authMiddleware.AuthMiddlewareDonor, getApprovedApplications);  // Get all approved applications for donors

module.exports = router;
