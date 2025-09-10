const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  seekerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'seeker',
    required: true
  },
  fullName: String,
  email: String,
  phone: String,
  address: String,
  travelType: String,
  familySize: String,
  incomeBracket: String,
  hajjReason: String,
  referenceName: String,
  referencePhone: String,
  referenceRelation: String,
  requestedAmount: Number,
  donorCount:{type:Number},
  collectedAmount: { type: Number, default: 0 ,optional: true},
  idFile: String, // S3 URL
  status: { type: String, default: 'pending' }, // pending, approved, rejected
  submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', applicationSchema);
