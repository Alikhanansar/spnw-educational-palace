const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');

require('../config/env');
const connectDB = require('../config/db');
const Admin = require('../models/Admin.model');
const Teacher = require('../models/Teacher.model');
const GalleryItem = require('../models/GalleryItem.model');
const Testimonial = require('../models/Testimonial.model');

const seedDataPath = path.join(__dirname, 'seedData.json');

const runSeed = async () => {
  await connectDB();

  const rawData = JSON.parse(fs.readFileSync(seedDataPath, 'utf8'));

  // 1. Optional Admin bootstrap from environment variables
  const seedEmail = process.env.ADMIN_SEED_EMAIL;
  const seedPassword = process.env.ADMIN_SEED_PASSWORD;
  const seedName = process.env.ADMIN_SEED_NAME || 'SPNW Super Admin';

  if (seedEmail && seedPassword) {
    const existingAdminCount = await Admin.countDocuments();
    if (existingAdminCount === 0) {
      await Admin.create({
        name: seedName,
        email: seedEmail.toLowerCase(),
        password: seedPassword,
        role: 'super_admin',
      });
      console.log(`Seeded initial super_admin account: ${seedEmail.toLowerCase()}`);
    } else {
      console.log(
        `Skipping admin user seed: ${existingAdminCount} administrator account(s) already exist.`
      );
    }
  } else {
    console.log(
      'Skipping admin user seed (ADMIN_SEED_EMAIL / ADMIN_SEED_PASSWORD not set). Run "npm run bootstrap:admin" after setting them in backend/.env.'
    );
  }

  // 2. Seed Teachers if empty
  const teacherCount = await Teacher.countDocuments();
  if (teacherCount === 0 && Array.isArray(rawData.teachers)) {
    await Teacher.insertMany(rawData.teachers);
    console.log(`Seeded ${rawData.teachers.length} teacher profiles.`);
  } else {
    console.log(`Teachers collection already has ${teacherCount} documents. Skipping.`);
  }

  // 3. Seed Gallery items if empty
  const galleryCount = await GalleryItem.countDocuments();
  if (galleryCount === 0 && Array.isArray(rawData.gallery)) {
    await GalleryItem.insertMany(rawData.gallery);
    console.log(`Seeded ${rawData.gallery.length} gallery items.`);
  } else {
    console.log(`Gallery collection already has ${galleryCount} documents. Skipping.`);
  }

  // 4. Seed Testimonials if empty and seed entries exist
  const testimonialCount = await Testimonial.countDocuments();
  if (
    testimonialCount === 0 &&
    Array.isArray(rawData.testimonials) &&
    rawData.testimonials.length > 0
  ) {
    await Testimonial.insertMany(rawData.testimonials);
    console.log(`Seeded ${rawData.testimonials.length} testimonials.`);
  } else if (testimonialCount === 0) {
    console.log('No seed testimonials provided. Skipping.');
  } else {
    console.log(`Testimonials collection already has ${testimonialCount} documents. Skipping.`);
  }

  await mongoose.connection.close(false);
  console.log('Database seeding complete.');
};

runSeed().catch(async (error) => {
  console.error('Seeding failed:', error.message);
  try {
    await mongoose.connection.close(false);
  } catch {
    // ignore
  }
  process.exit(1);
});
