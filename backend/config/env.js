const net = require('net');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const parseCorsOrigins = (value, isProduction) => {
  if (!value) {
    return isProduction
      ? ['http://localhost:3000']
      : ['http://localhost:3000', 'http://127.0.0.1:3000'];
  }

  const origins = value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  if (!isProduction && origins.includes('http://localhost:3000') && !origins.includes('http://127.0.0.1:3000')) {
    origins.push('http://127.0.0.1:3000');
  }

  return origins;
};

const parseDnsServers = (value) => {
  if (!value || !value.trim()) {
    return [];
  }

  const servers = value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  for (const server of servers) {
    if (net.isIP(server) === 0) {
      throw new Error(
        `Invalid IP address "${server}" in MONGODB_DNS_SERVERS. Provide comma-separated IPv4 or IPv6 addresses.`
      );
    }
  }

  return servers;
};

const nodeEnv = process.env.NODE_ENV || 'development';
const isProduction = nodeEnv === 'production';
const port = Number(process.env.PORT) || 5000;

if (!Number.isInteger(port) || port <= 0 || port > 65535) {
  throw new Error(`Invalid PORT value: ${process.env.PORT}`);
}

const env = {
  nodeEnv,
  isProduction,
  port,
  mongodbUri: (process.env.MONGODB_URI || '').trim(),
  mongodbDbName: (process.env.MONGODB_DB_NAME || 'spnw_database').trim(),
  mongodbDnsServers: parseDnsServers(process.env.MONGODB_DNS_SERVERS),
  corsOrigins: parseCorsOrigins(process.env.CORS_ORIGIN, isProduction),
  jwtSecret: process.env.JWT_SECRET || '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  cookieName: process.env.COOKIE_NAME || 'spnw_admin_token',
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
    folder: process.env.CLOUDINARY_FOLDER || 'spnw-educational-palace',
  },
  attendance: {
    pinPepper:
      process.env.ATTENDANCE_PIN_PEPPER ||
      process.env.JWT_SECRET ||
      'spnw-dev-attendance-pin-pepper',
    campusLatitude:
      process.env.SPNW_CAMPUS_LAT !== undefined &&
      process.env.SPNW_CAMPUS_LAT.trim() !== '' &&
      Number.isFinite(Number(process.env.SPNW_CAMPUS_LAT))
        ? Number(process.env.SPNW_CAMPUS_LAT)
        : null,
    campusLongitude:
      process.env.SPNW_CAMPUS_LNG !== undefined &&
      process.env.SPNW_CAMPUS_LNG.trim() !== '' &&
      Number.isFinite(Number(process.env.SPNW_CAMPUS_LNG))
        ? Number(process.env.SPNW_CAMPUS_LNG)
        : null,
    allowedRadiusMeters: Number(process.env.SPNW_CAMPUS_RADIUS_METERS) || 150,
    maxGpsAccuracyMeters: Number(process.env.SPNW_MAX_GPS_ACCURACY_METERS) || 75,
  },
};

if (env.isProduction) {
  const missingProdVars = [];
  if (!env.mongodbUri || !env.mongodbUri.trim()) {
    missingProdVars.push('MONGODB_URI');
  }
  if (!process.env.CORS_ORIGIN || !process.env.CORS_ORIGIN.trim()) {
    missingProdVars.push('CORS_ORIGIN');
  }
  if (!env.jwtSecret || !env.jwtSecret.trim()) {
    missingProdVars.push('JWT_SECRET');
  }
  if (!process.env.ATTENDANCE_PIN_PEPPER || !process.env.ATTENDANCE_PIN_PEPPER.trim()) {
    missingProdVars.push('ATTENDANCE_PIN_PEPPER');
  }
  if (missingProdVars.length > 0) {
    throw new Error(
      `Missing required production environment variable(s): ${missingProdVars.join(', ')}. Configure them before starting the server with NODE_ENV=production.`
    );
  }
}

module.exports = env;
