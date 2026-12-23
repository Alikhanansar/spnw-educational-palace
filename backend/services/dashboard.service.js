const Teacher = require('../models/Teacher.model');
const GalleryItem = require('../models/GalleryItem.model');
const Testimonial = require('../models/Testimonial.model');
const Enquiry = require('../models/Enquiry.model');
const { getDatabaseStatus } = require('../config/db');
const { isCloudinaryConfigured } = require('../config/cloudinary');

const getDashboardOverview = async () => {
  const [
    totalTeachers,
    activeTeachers,
    teachersByGroupRaw,
    totalGalleryItems,
    activeGalleryItems,
    galleryByCategoryRaw,
    totalTestimonials,
    activeTestimonials,
    pendingTestimonials,
    rejectedTestimonials,
    totalEnquiries,
    enquiriesByStatusRaw,
    recentEnquiries,
    recentTeachers,
  ] = await Promise.all([
    Teacher.countDocuments(),
    Teacher.countDocuments({ isActive: true }),
    Teacher.aggregate([
      { $group: { _id: '$facultyGroup', count: { $sum: 1 } } },
    ]),
    GalleryItem.countDocuments(),
    GalleryItem.countDocuments({ isActive: true }),
    GalleryItem.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]),
    Testimonial.countDocuments(),
    Testimonial.countDocuments({
      isActive: true,
      $or: [{ status: 'approved' }, { status: { $exists: false } }],
    }),
    Testimonial.countDocuments({ status: 'pending' }),
    Testimonial.countDocuments({ status: 'rejected' }),
    Enquiry.countDocuments(),
    Enquiry.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    Enquiry.find().sort({ createdAt: -1 }).limit(6).lean(),
    Teacher.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name role facultyGroup image createdAt')
      .lean(),
  ]);

  const toCountMap = (rows, defaults = {}) => {
    const map = { ...defaults };
    for (const row of rows) {
      if (row._id) map[row._id] = row.count;
    }
    return map;
  };

  const dbStatus = getDatabaseStatus();

  return {
    counts: {
      teachers: {
        total: totalTeachers,
        active: activeTeachers,
        byGroup: toCountMap(teachersByGroupRaw, {
          director: 0,
          male: 0,
          female: 0,
        }),
      },
      gallery: {
        total: totalGalleryItems,
        active: activeGalleryItems,
        byCategory: toCountMap(galleryByCategoryRaw, {
          events: 0,
          students: 0,
          teachers: 0,
          campus: 0,
          classrooms: 0,
        }),
      },
      testimonials: {
        total: totalTestimonials,
        active: activeTestimonials,
        approved: activeTestimonials,
        pending: pendingTestimonials,
        rejected: rejectedTestimonials,
      },
      enquiries: {
        total: totalEnquiries,
        byStatus: toCountMap(enquiriesByStatusRaw, {
          new: 0,
          in_progress: 0,
          resolved: 0,
          archived: 0,
        }),
      },
    },
    recentEnquiries,
    recentTeachers,
    system: {
      databaseStatus: dbStatus.status,
      databaseName: dbStatus.name,
      cloudinaryConfigured: isCloudinaryConfigured(),
      uptimeSeconds: Math.round(process.uptime()),
    },
  };
};

module.exports = {
  getDashboardOverview,
};
