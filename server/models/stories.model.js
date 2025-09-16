const mongoose = require("mongoose");

const storySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "seeker", // since only seeker can share stories
    required: true,
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
   fileUrl: { type: String, required: true },
  fileKey: { type: String, required: true },
  fileType: { type: String, required: true }, // Hetzner bucket file URL
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
}, { timestamps: true });

module.exports = mongoose.model("stories", storySchema);
