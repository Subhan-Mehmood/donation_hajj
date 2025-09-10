const Application = require('../models/application.model');
const { uploadFile,getFile } = require('../utils/S3');
const { s3 } = require('../utils/S3');
const Donation = require('../models/donation.model');
const seekerModel = require('../models/seeker.model')

// Submit Application
const submitApplication = async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ message: 'ID/Passport file is required' });
    
    // fetch seeker who applied for this
    const seeker = await seekerModel.findOne({email:req.body.email})
   
    const s3Response = await uploadFile(file);

    const applicationData = {
      ...req.body,
      idFile: s3Response.Location,
      seekerId:seeker._id
    };

    const application = await Application.create(applicationData);

    res.status(201).json({ message: 'Application submitted successfully', application });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all applications (Admin)
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find();
    res.status(200).json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update application status (Admin)
const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const application = await Application.findById(id);
    if (!application) return res.status(404).json({ message: 'Application not found' });

    application.status = status;
    await application.save();

    res.status(200).json({ message: `Application ${status} successfully`, application });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};



const getApplicationFile = async (req, res) => {
  try {
    const { id } = req.params;
    const application = await Application.findById(id);
    
    if (!application || !application.idFile) {
      return res.status(404).json({ message: 'File not found' });
    }

    // Extract the key from the S3 URL
    const fileKey = application.idFile.split('/').pop();
    
    const params = {
      Bucket: process.env.HETZNER_BUCKET_NAME,
      Key: fileKey
    };

    // Get file from Hetzner S3 directly
    const fileData = await s3.getObject(params).promise();
    
    // Set appropriate headers
    res.setHeader('Content-Type', fileData.ContentType || 'application/octet-stream');
    res.setHeader('Content-Disposition', `inline; filename="${fileKey}"`);
    
    // Send the file
    res.send(fileData.Body);
  } catch (error) {
    console.error('Error getting file:', error);
    res.status(500).json({ message: 'Error accessing file' });
  }
};

const getApprovedApplications = async (req, res) => {
  try {
   
    const applications = await Application.find({ status: 'approved' });
   
    // Only add donor count for each application
    const applicationsWithStats = await Promise.all(
      applications.map(async (app) => {
        const donations = await Donation.find({ seekerId: app.seekerId, status: 'completed' });
        const donorCount = donations.length;
        return {
          ...app.toObject(),
          donorCount
        };
      })
    );
    res.status(200).json(applicationsWithStats);
  } catch (error) {
    console.error('Error fetching approved applications:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getApplicationForPayment = async (req, res) => {
  try {

    const { applicationId } = req.query;
    
    if (!applicationId) {
      return res.status(400).json({ message: 'Application ID is required' });
    }
    const application = await Application.findById(applicationId);
    if (!application || application.status !== 'approved') {
      return res.status(404).json({ message: 'Approved application not found' });
    }
    res.status(200).json(application);
  } catch (error) {
    console.error('Error fetching application for payment:', error);
    res.status(500).json({ message: 'Server error' });
  }
}



module.exports = {
  submitApplication,
  getApplications,
  updateApplicationStatus,
  getApplicationFile,
  getApprovedApplications,
  getApplicationForPayment
};
