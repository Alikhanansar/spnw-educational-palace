const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    phone: {
      type: String,
      trim: true,
      maxlength: [30, 'Phone number cannot exceed 30 characters'],
    },
    contact: {
      type: String,
      trim: true,
      maxlength: [120, 'Contact details cannot exceed 120 characters'],
    },
    subject: {
      type: String,
      trim: true,
      default: 'General Academy Inquiry',
      maxlength: [160, 'Subject cannot exceed 160 characters'],
    },
    interest: {
      type: String,
      enum: ['english', 'computer', 'calligraphy', 'admissions', 'general'],
      default: 'general',
    },
    course: {
      type: String,
      trim: true,
      maxlength: [160, 'Course name cannot exceed 160 characters'],
    },
    shift: {
      type: String,
      trim: true,
      maxlength: [60, 'Shift cannot exceed 60 characters'],
    },
    message: {
      type: String,
      required: [true, 'Enquiry message is required'],
      trim: true,
      minlength: [5, 'Message must be at least 5 characters'],
      maxlength: [2000, 'Message cannot exceed 2000 characters'],
    },
    source: {
      type: String,
      enum: ['contact', 'enrollment-modal', 'general'],
      default: 'contact',
    },
    status: {
      type: String,
      enum: {
        values: ['new', 'in_progress', 'resolved', 'archived'],
        message: 'Status must be new, in_progress, resolved, or archived',
      },
      default: 'new',
      index: true,
    },
    adminNotes: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Admin notes cannot exceed 1000 characters'],
    },
    repliedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

enquirySchema.pre('validate', function ensureContactInfo(next) {
  if (!this.contact) {
    this.contact = this.phone || this.email || '';
  }
  if (!this.phone && !this.email && !this.contact) {
    this.invalidate('contact', 'Phone number or email address is required.');
  }
  next();
});

enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('Enquiry', enquirySchema);
