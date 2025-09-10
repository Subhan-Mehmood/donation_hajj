// models/DonationStatus.js
const mongoose = require("mongoose");

const trackingSchema = new mongoose.Schema(
  {
    donationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Donation",
      required: true,
    },
    donorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Donor",
      required: true,
    },
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
    },
    applicantName: {
      type: String,
      required: true, 
    },
    newStatus: {
      type: String,
      enum: ["pending", "ongoing", "completed"],
      required: true,
    },
    updateMessage: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("tracking", trackingSchema);
