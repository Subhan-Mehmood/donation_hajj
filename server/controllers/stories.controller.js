const Story = require("../models/stories.model");
const { s3 ,uploadFile } = require("../utils/S3");

// ✅ Submit a new story (user uploads)
exports.submitStory = async (req, res) => {
  try {
    const { title, description } = req.body;
    const file = req.file;
    console.log(req.body)

    if (!file) return res.status(400).json({ error: "File is required" });

    // Upload to Hetzner bucket (using your util)
    const result = await uploadFile(file);

    const story = await Story.create({
      userId: req.seeker._id, // seeker auth
      title,
      description,
        fileUrl: result.Location,   // public URL from Hetzner
       fileKey: result.Key,        // actual object key (important for fetching)
       fileType: file.mimetype,    // store type for rendering // Hetzner returns the public URL
      status: "pending",
    });

    res.status(201).json({ message: "Story submitted successfully", story });
  } catch (err) {
    console.error("Submit story error:", err);
    res.status(500).json({ error: "Failed to submit story" });
  }
};

// ✅ Get all pending stories (admin review)
exports.getPendingStories = async (req, res) => {
  try {
    const stories = await Story.find({ status: "pending" })
    res.json(stories);
  } catch (err) {
    console.error("Get pending stories error:", err);
    res.status(500).json({ error: "Failed to fetch pending stories" });
  }
};

// ✅ Update story status (approve/reject)
exports.updateStoryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const story = await Story.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    if (!story) return res.status(404).json({ error: "Story not found" });

    res.json({ message: `Story ${status} successfully`, story });
  } catch (err) {
    console.error("Update story status error:", err);
    res.status(500).json({ error: "Failed to update story" });
  }
};

// ✅ Get all approved stories
exports.getApprovedStories = async (req, res) => {
  try {
    const stories = await Story.find({ status: "approved" })
      .sort({ createdAt: -1 });
    res.json(stories);
  } catch (err) {
    console.error("Get approved stories error:", err);
    res.status(500).json({ error: "Failed to fetch stories" });
  }
};

exports.getStoryFile = async (req, res) => {
  try {
    const { id } = req.params;
    const story = await Story.findById(id);

    if (!story || !story.fileKey) {
      return res.status(404).json({ error: "File not found" });
    }

    const params = {
      Bucket: process.env.HETZNER_BUCKET_NAME,
      Key: story.fileKey,   // use stored key instead of parsing URL
    };

    const file = await s3.getObject(params).promise();

    res.setHeader("Content-Type", story.fileType || file.ContentType || "application/octet-stream");
    res.send(file.Body);
  } catch (err) {
    console.error("Get story file error:", err);
    res.status(500).json({ error: "Failed to fetch story file" });
  }
};