const AWS = require('aws-sdk');

// Configure AWS SDK for Hetzner
const s3 = new AWS.S3({
  endpoint: process.env.HETZNER_ENDPOINT.startsWith('http')
    ? process.env.HETZNER_ENDPOINT
    : `https://${process.env.HETZNER_ENDPOINT}`,
  accessKeyId: process.env.HETZNER_ACCESS_KEY,
  secretAccessKey: process.env.HETZNER_SECRET_KEY,
  s3ForcePathStyle: true,
  signatureVersion: 'v4',
  region: 'us-east-1'
});

const uploadFile = (file) => {
  const params = {
    Bucket: process.env.HETZNER_BUCKET_NAME,
    Key: `${Date.now()}_${file.originalname}`,
    Body: file.buffer,
    ContentType: file.mimetype
  };
  
  return s3.upload(params).promise();
};

const getFile = (key) => {
  const params = {
    Bucket: process.env.HETZNER_BUCKET_NAME,
    Key: key
  };
  
  return s3.getObject(params).promise();
};

module.exports = { s3, uploadFile, getFile };