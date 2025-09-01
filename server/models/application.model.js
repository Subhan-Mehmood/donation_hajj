const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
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
  idFile: String, // S3 URL
  status: { type: String, default: 'pending' }, // pending, approved, rejected
  submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', applicationSchema);
