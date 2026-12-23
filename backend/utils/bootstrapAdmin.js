const { connectDB, disconnectDB } = require('../config/db');
const Admin = require('../models/Admin.model');

const WEAK_PASSWORDS = new Set([
  'password',
  'password123',
  'admin123',
  'admin1234',
  '12345678',
  'qwerty123',
  'changeme123',
]);

const bootstrapFirstAdmin = async () => {
  const name = (process.env.ADMIN_SEED_NAME || 'SPNW Super Admin').trim();
  const email = (process.env.ADMIN_SEED_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD || '';

  if (!email || !password) {
    throw new Error(
      'ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD must be configured locally in backend/.env before running bootstrap:admin.'
    );
  }

  if (/<[^>]+>/.test(email) || /<[^>]+>/.test(password)) {
    throw new Error(
      'ADMIN_SEED_EMAIL or ADMIN_SEED_PASSWORD still contains template placeholders.'
    );
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    throw new Error('ADMIN_SEED_EMAIL must be a valid email address.');
  }

  if (
    password.length < 8 ||
    !/[A-Za-z]/.test(password) ||
    !/[0-9]/.test(password) ||
    WEAK_PASSWORDS.has(password.toLowerCase())
  ) {
    throw new Error(
      'ADMIN_SEED_PASSWORD must be at least 8 characters, include both letters and numbers, and must not be a common weak password.'
    );
  }

  await connectDB();

  try {
    const existingCount = await Admin.countDocuments();
    if (existingCount > 0) {
      console.log(
        `Bootstrap skipped: ${existingCount} administrator account(s) already exist in spnw_database.`
      );
      return;
    }

    const admin = await Admin.create({
      name,
      email,
      password,
      role: 'super_admin',
      isActive: true,
    });

    console.log(
      `Initial super_admin account created successfully for "${admin.email}". You may now remove ADMIN_SEED_PASSWORD from backend/.env.`
    );
  } finally {
    await disconnectDB();
  }
};

bootstrapFirstAdmin().catch(async (error) => {
  console.error('Admin bootstrap failed:', error.message);
  try {
    await disconnectDB();
  } catch {
    // ignore cleanup error
  }
  process.exit(1);
});
