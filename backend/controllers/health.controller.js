const env = require('../config/env');
const { getDatabaseStatus } = require('../config/db');
const { isCloudinaryConfigured } = require('../config/cloudinary');

const getHealth = (req, res) => {
  const database = getDatabaseStatus();

  res.status(200).json({
    success: true,
    message: 'SPNW Educational Palace backend service is healthy',
    timestamp: new Date().toISOString(),
    uptime: Math.round(process.uptime()),
    environment: env.nodeEnv,
    database,
    storage: {
      cloudinaryConfigured: isCloudinaryConfigured(),
    },
  });
};

const getReadiness = (req, res) => {
  const database = getDatabaseStatus();
  const statusCode = database.ready ? 200 : 503;

  res.status(statusCode).json({
    success: database.ready,
    statusCode,
    message: database.ready
      ? 'SPNW Educational Palace backend is ready'
      : 'Database connection is not ready',
    timestamp: new Date().toISOString(),
    database,
    storage: {
      cloudinaryConfigured: isCloudinaryConfigured(),
    },
  });
};

module.exports = {
  getHealth,
  getReadiness,
};
