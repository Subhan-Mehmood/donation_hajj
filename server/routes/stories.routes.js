// routes/stories.routes.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const authMiddleware = require("../Middlewares/Auth/Auth");
const {
  submitStory,
  getPendingStories,
  updateStoryStatus,
  getApprovedStories,
  getStoryFile
} = require("../controllers/stories.controller");

// ✅ multer memory storage (same as application upload)
const upload = multer({ storage: multer.memoryStorage() });



// Seeker uploads story (title, description, file)
router.post(
  "/submit",
  authMiddleware.AuthMiddlewareSeeker,
  upload.single("file"),
  submitStory
);

// Admin fetches all pending stories
router.get(
  "/pending",
  authMiddleware.AuthMiddleware,
  getPendingStories
);

// Admin approves/rejects a story
router.put(
  "/update/:id",
  authMiddleware.AuthMiddleware,
  updateStoryStatus
);

// Public route to fetch all approved stories
router.get("/approved", getApprovedStories);

//  Serve story file securely (inline view for image/video)
router.get(
  "/file/:id",
  getStoryFile
)

module.exports = router;
