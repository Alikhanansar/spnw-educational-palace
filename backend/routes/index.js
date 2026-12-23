const express = require('express');
const healthRoutes = require('./health.routes');
const authRoutes = require('./auth.routes');
const teacherRoutes = require('./teacher.routes');
const galleryRoutes = require('./gallery.routes');
const testimonialRoutes = require('./testimonial.routes');
const enquiryRoutes = require('./enquiry.routes');
const dashboardRoutes = require('./dashboard.routes');
const attendancePublicRoutes = require('./attendancePublic.routes');
const attendanceAdminRoutes = require('./attendanceAdmin.routes');
const requireDatabase = require('../middleware/dbReady.middleware');

const router = express.Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/teachers', requireDatabase, teacherRoutes);
router.use('/gallery', requireDatabase, galleryRoutes);
router.use('/testimonials', requireDatabase, testimonialRoutes);
router.use('/enquiries', requireDatabase, enquiryRoutes);
router.use('/dashboard', requireDatabase, dashboardRoutes);
router.use('/attendance/public', requireDatabase, attendancePublicRoutes);
router.use('/admin/attendance', requireDatabase, attendanceAdminRoutes);

module.exports = router;
