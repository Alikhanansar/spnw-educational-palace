const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    role: {
      type: String,
      trim: true,
      default: 'Student',
      maxlength: [120, 'Role cannot exceed 120 characters'],
    },
    quote: {
      type: String,
      required: [true, 'Testimonial quote is required'],
      trim: true,
      minlength: [10, 'Quote must be at least 10 characters'],
      maxlength: [1200, 'Quote cannot exceed 1200 characters'],
    },
    image: {
      type: String,
      trim: true,
      default: '',
    },
    imagePublicId: {
      type: String,
      trim: true,
      default: '',
    },
    course: {
      type: String,
      trim: true,
      maxlength: [140, 'Course name cannot exceed 140 characters'],
    },
    rating: {
      type: Number,
      required: [true, 'Star rating is required'],
      min: [1, 'Rating must be between 1 and 5'],
      max: [5, 'Rating must be between 1 and 5'],
      default: 5,
    },
    session: {
      type: String,
      trim: true,
      maxlength: [60, 'Session cannot exceed 60 characters'],
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: false,
      index: true,
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'approved', 'rejected'],
        message: 'Status must be pending, approved, or rejected',
      },
      default: 'pending',
      index: true,
    },
    source: {
      type: String,
      enum: ['admin', 'student'],
      default: 'student',
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

testimonialSchema.index({ status: 1, isActive: 1, displayOrder: 1, createdAt: -1 });

module.exports = mongoose.model('Testimonial', testimonialSchema);
