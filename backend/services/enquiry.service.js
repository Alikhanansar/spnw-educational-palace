const Enquiry = require('../models/Enquiry.model');
const ApiError = require('../utils/ApiError');

const buildWhatsAppUrl = (enquiry) => {
  const contactValue = enquiry.phone || enquiry.email || enquiry.contact || '';
  const text = encodeURIComponent(
    `Salam SPNW Admissions, my name is ${enquiry.name}.\n\nSubject: ${
      enquiry.subject || 'Academy Inquiry'
    }\n${enquiry.course ? `Course/Program: ${enquiry.course}\n` : ''}${
      enquiry.shift ? `Preferred Shift: ${enquiry.shift}\n` : ''
    }Contact: ${contactValue}\n\nDetails:\n${enquiry.message}`
  );
  return `https://wa.me/923361325672?text=${text}`;
};

const createEnquiry = async (payload) => {
  const data = { ...payload };

  if (!data.email) delete data.email;
  if (!data.phone) delete data.phone;

  if (!data.contact) {
    data.contact = data.phone || data.email || '';
  }

  const enquiry = await Enquiry.create(data);
  const enquiryObj = enquiry.toObject();

  return {
    enquiry: enquiryObj,
    directWhatsAppUrl: buildWhatsAppUrl(enquiryObj),
  };
};

const listEnquiries = async (query = {}) => {
  const filter = {};

  if (
    query.status &&
    ['new', 'in_progress', 'resolved', 'archived'].includes(query.status)
  ) {
    filter.status = query.status;
  }

  if (query.source && ['contact', 'enrollment-modal', 'general'].includes(query.source)) {
    filter.source = query.source;
  }

  if (query.search && query.search.trim()) {
    const escaped = query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'i');
    filter.$or = [
      { name: regex },
      { email: regex },
      { phone: regex },
      { contact: regex },
      { subject: regex },
      { course: regex },
      { message: regex },
    ];
  }

  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 20, 1), 100);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Enquiry.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Enquiry.countDocuments(filter),
  ]);

  return {
    items,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
};

const getEnquiryById = async (id) => {
  const enquiry = await Enquiry.findById(id).lean();
  if (!enquiry) {
    throw new ApiError(404, 'Enquiry not found.');
  }
  return enquiry;
};

const updateEnquiry = async (id, payload) => {
  const enquiry = await Enquiry.findById(id);
  if (!enquiry) {
    throw new ApiError(404, 'Enquiry not found.');
  }

  if (payload.status) {
    enquiry.status = payload.status;
    if (payload.status === 'resolved' && !enquiry.repliedAt) {
      enquiry.repliedAt = new Date();
    }
  }

  if (payload.adminNotes !== undefined) {
    enquiry.adminNotes = payload.adminNotes;
  }

  await enquiry.save();
  return enquiry.toObject();
};

const deleteEnquiry = async (id) => {
  const enquiry = await Enquiry.findById(id);
  if (!enquiry) {
    throw new ApiError(404, 'Enquiry not found.');
  }

  await enquiry.deleteOne();
  return { id };
};

module.exports = {
  createEnquiry,
  listEnquiries,
  getEnquiryById,
  updateEnquiry,
  deleteEnquiry,
};
