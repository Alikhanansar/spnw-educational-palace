const jwt = require('jsonwebtoken');
const env = require('../config/env');
const ApiError = require('./ApiError');

const getSecret = () => {
  if (!env.jwtSecret) {
    throw new ApiError(500, 'Authentication secret is not configured.');
  }
  return env.jwtSecret;
};

const parseExpiresInMs = (expiresIn) => {
  if (typeof expiresIn === 'number' && Number.isFinite(expiresIn)) {
    return expiresIn * 1000;
  }
  const match = String(expiresIn || '7d').trim().match(/^(\d+)([smhd])$/i);
  if (!match) {
    return 7 * 24 * 60 * 60 * 1000;
  }
  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();
  const multipliers = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };
  return amount * multipliers[unit];
};

const signAccessToken = (payload) =>
  jwt.sign(payload, getSecret(), {
    expiresIn: env.jwtExpiresIn,
    algorithm: 'HS256',
  });

const verifyAccessToken = (token) =>
  jwt.verify(token, getSecret(), { algorithms: ['HS256'] });

const getCookieOptions = () => ({
  httpOnly: true,
  secure: env.isProduction,
  sameSite: env.isProduction ? 'none' : 'lax',
  maxAge: parseExpiresInMs(env.jwtExpiresIn),
  path: '/',
});

const getClearCookieOptions = () => ({
  httpOnly: true,
  secure: env.isProduction,
  sameSite: env.isProduction ? 'none' : 'lax',
  path: '/',
});

module.exports = {
  signAccessToken,
  verifyAccessToken,
  getCookieOptions,
  getClearCookieOptions,
};
