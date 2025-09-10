const Tracking = require("../models/Tracking.model");

// @desc Create a new donation status update
// @route POST /tracking/updatestatus
exports.createStatusUpdate = async (req, res) => {
  try {
    const { donationId, donorId, adminId, applicantName, newStatus, updateMessage } = req.body;

    if (!donationId || !donorId || !adminId || !applicantName || !newStatus || !updateMessage) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newUpdate = await Tracking.create({
      donationId,
      donorId,
      adminId,
      applicantName,
      newStatus,
      updateMessage,
    });

    res.status(201).json({
      success: true,
      message: "Donation status updated successfully",
      update: newUpdate,
    });
  } catch (error) {
    console.error("Error creating donation status update:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc Get donation status updates for a donor
// @route GET /tracking/status/:donorId
exports.getDonorUpdates = async (req, res) => {
  try {
    const { donorId } = req.params;
  console.log(donorId)
    const updates = await Tracking.find({ donorId })
    res.status(200).json(updates);
  } catch (error) {
    console.error("Error fetching donor updates:", error);
    res.status(500).json({ message: "Server error" });
  }
};
