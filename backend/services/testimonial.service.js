const Testimonial = require('../models/Testimonial.model');
const ApiError = require('../utils/ApiError');
const { uploadImage, deleteImage } = require('./cloudinary.service');

const PUBLIC_CACHE_TTL_MS = 30 * 1000;
const PUBLIC_TESTIMONIAL_PROJECTION = {
  _id: 1,
  name: 1,
  role: 1,
  quote: 1,
  image: 1,
  course: 1,
  rating: 1,
  session: 1,
  isFeatured: 1,
  isActive: 1,
  status: 1,
  createdAt: 1,
};

const publicListCache = new Map();

const invalidatePublicTestimonialsCache = () => {
  publicListCache.clear();
};

const buildPublicApprovedFilter = () => ({
  isActive: true,
  status: 'approved',
});

const listTestimonials = async (query = {}, isAdmin = false) => {
  let filter = {};
  const isFeaturedOnly = query.featured === 'true';

  if (!isAdmin) {
    const cacheKey = isFeaturedOnly ? 'featured' : 'all';
    const cached = publicListCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }
    filter = buildPublicApprovedFilter();
  } else if (
    query.status &&
    ['pending', 'approved', 'rejected'].includes(query.status)
  ) {
    if (query.status === 'approved') {
      filter = buildPublicApprovedFilter();
    } else {
      filter = { status: query.status };
    }
  } else if (query.includeInactive !== 'true' && query.status !== 'all') {
    filter = buildPublicApprovedFilter();
  } else if (query.isActive !== undefined) {
    filter.isActive = query.isActive === 'true';
  }

  if (isFeaturedOnly) {
    filter.isFeatured = true;
  }

  const dbQuery = Testimonial.find(
    filter,
    isAdmin ? undefined : PUBLIC_TESTIMONIAL_PROJECTION
  ).sort({ displayOrder: 1, createdAt: -1 });

  const results = await dbQuery.lean();

  if (!isAdmin) {
    const cacheKey = isFeaturedOnly ? 'featured' : 'all';
    publicListCache.set(cacheKey, {
      data: results,
      expiresAt: Date.now() + PUBLIC_CACHE_TTL_MS,
    });
  }

  return results;
};

const getTestimonialById = async (id, isAdmin = false) => {
  const testimonial = await Testimonial.findById(
    id,
    isAdmin ? undefined : PUBLIC_TESTIMONIAL_PROJECTION
  ).lean();
  if (!testimonial) {
    throw new ApiError(404, 'Testimonial not found.');
  }

  const isPubliclyApproved =
    testimonial.isActive === true && testimonial.status === 'approved';

  if (!isAdmin && !isPubliclyApproved) {
    throw new ApiError(404, 'Testimonial not found.');
  }

  return testimonial;
};

const submitPublicReview = async (payload) => {
  const testimonial = await Testimonial.create({
    name: payload.name,
    role: 'Student',
    course: payload.course,
    rating: payload.rating,
    quote: payload.quote,
    image: '',
    imagePublicId: '',
    displayOrder: 0,
    isFeatured: false,
    isActive: false,
    status: 'pending',
    source: 'student',
  });

  return {
    _id: testimonial._id,
    name: testimonial.name,
    course: testimonial.course,
    rating: testimonial.rating,
    quote: testimonial.quote,
    status: testimonial.status,
    createdAt: testimonial.createdAt,
  };
};

const createTestimonial = async (payload, file, adminId = null) => {
  const data = { ...payload, source: 'admin' };

  if (data.status) {
    data.isActive = data.status === 'approved';
  } else {
    data.isActive = data.isActive !== false;
    data.status = data.isActive ? 'approved' : 'rejected';
  }

  if (adminId) {
    data.reviewedBy = adminId;
    data.reviewedAt = data.status === 'pending' ? null : new Date();
  }

  if (file) {
    const uploaded = await uploadImage(file, 'testimonials');
    data.image = uploaded.url;
    data.imagePublicId = uploaded.publicId;
  }

  const testimonial = await Testimonial.create(data);
  invalidatePublicTestimonialsCache();
  return testimonial.toObject();
};

const updateTestimonial = async (id, payload, file, adminId = null) => {
  const testimonial = await Testimonial.findById(id);
  if (!testimonial) {
    throw new ApiError(404, 'Testimonial not found.');
  }

  const updates = { ...payload };

  if (updates.status !== undefined) {
    updates.isActive = updates.status === 'approved';
    updates.reviewedAt = updates.status === 'pending' ? null : new Date();
    if (adminId) {
      updates.reviewedBy = adminId;
    }
  } else if (updates.isActive !== undefined) {
    updates.status = updates.isActive
      ? 'approved'
      : testimonial.status === 'pending'
      ? 'pending'
      : 'rejected';
    if (updates.isActive) {
      updates.reviewedAt = new Date();
      if (adminId) updates.reviewedBy = adminId;
    }
  }

  if (file) {
    const uploaded = await uploadImage(file, 'testimonials');
    if (
      testimonial.imagePublicId ||
      (testimonial.image && testimonial.image.startsWith('/uploads/'))
    ) {
      await deleteImage(testimonial.imagePublicId, testimonial.image);
    }
    updates.image = uploaded.url;
    updates.imagePublicId = uploaded.publicId;
  }

  Object.assign(testimonial, updates);
  await testimonial.save();
  invalidatePublicTestimonialsCache();
  return testimonial.toObject();
};

const updateTestimonialStatus = async (id, status, adminId = null) => {
  const testimonial = await Testimonial.findById(id);
  if (!testimonial) {
    throw new ApiError(404, 'Testimonial not found.');
  }

  testimonial.status = status;
  testimonial.isActive = status === 'approved';
  testimonial.reviewedAt = status === 'pending' ? null : new Date();
  testimonial.reviewedBy = adminId || null;

  await testimonial.save();
  invalidatePublicTestimonialsCache();
  return testimonial.toObject();
};

const deleteTestimonial = async (id) => {
  const testimonial = await Testimonial.findById(id);
  if (!testimonial) {
    throw new ApiError(404, 'Testimonial not found.');
  }

  if (
    testimonial.imagePublicId ||
    (testimonial.image && testimonial.image.startsWith('/uploads/'))
  ) {
    await deleteImage(testimonial.imagePublicId, testimonial.image);
  }

  await testimonial.deleteOne();
  invalidatePublicTestimonialsCache();
  return { id };
};

module.exports = {
  listTestimonials,
  getTestimonialById,
  submitPublicReview,
  createTestimonial,
  updateTestimonial,
  updateTestimonialStatus,
  deleteTestimonial,
};
