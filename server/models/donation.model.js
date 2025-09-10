const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    donorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    donorName: { type: String, required: true },
    applicationId: { type: mongoose.Schema.Types.ObjectId, ref: "Application", required: true },
    applicantName: { type: String, required: true },
    amount: { type: Number, required: true },
    donorCount: { type: Number, default: 0 },
    currency: { type: String, default: "usd" },
    stripePaymentId: { type: String },
    stripeSessionId: { type: String, required: true },
    subscriptionId: { type: String }, // for recurring
    recurring: { type: String, enum: ["one_time", "monthly"], default: "one_time" },
    status: { type: String, enum: ["pending", "completed", "failed"], default: "pending" },
    collectedAmount:{type:Number}
  },
  { timestamps: true }
);

module.exports = mongoose.model("Donation", donationSchema);
