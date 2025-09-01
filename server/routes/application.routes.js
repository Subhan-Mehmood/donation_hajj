const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer(); // stores files in memory
const {
  submitApplication,
  getApplications,
  updateApplicationStatus,
  getApplicationFile

} = require('../controllers/application.controller');

// Routes
router.post('/submit', upload.single('idUpload'), submitApplication); // Seeker form submission
router.get('/all', getApplications); // Admin view all
router.put('/update/:id', updateApplicationStatus); // Admin approve/reject
router.get('/file/:id', getApplicationFile); // Get application file

module.exports = router;
