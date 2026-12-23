const { v2: cloudinary } = require('cloudinary');
const env = require('./env');

const hasPlaceholder = (value) =>
  !value ||
  /<[^>]+>/.test(value) ||
  /^your_(cloudinary_|cloud_name|api_key|api_secret)/i.test(value.trim());

const isCloudinaryConfigured = () =>
  Boolean(
    !hasPlaceholder(env.cloudinary.cloudName) &&
      !hasPlaceholder(env.cloudinary.apiKey) &&
      !hasPlaceholder(env.cloudinary.apiSecret)
  );

if (isCloudinaryConfigured()) {
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
    secure: true,
  });
}

module.exports = {
  cloudinary,
  isCloudinaryConfigured,
};
