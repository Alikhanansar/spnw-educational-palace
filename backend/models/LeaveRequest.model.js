const mongoose = require('mongoose');

const leaveRequestSchema = new mongoose.Schema(
  {
    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AttendanceTeacher',
      required: true,
      index: true,
    },
    category: {
      type: String,
      enum: ['casual', 'sick', 'emergency', 'other'],
      required: [true, 'Leave category is required'],
    },
    startDate: {
      type: String,
      required: true,
      match: [/^\d{4}-\d{2}-\d{2}$/, 'startDate must be YYYY-MM-DD'],
      index: true,
    },
    endDate: {
      type: String,
      required: true,
      match: [/^\d{4}-\d{2}-\d{2}$/, 'endDate must be YYYY-MM-DD'],
      index: true,
    },
    totalDays: {
      type: Number,
      required: true,
      min: 1,
    },
    reason: {
      type: String,
      required: [true, 'Leave reason is required'],
      trim: true,
      minlength: [5, 'Please provide at least 5 characters for leave reason'],
      maxlength: [600, 'Reason cannot exceed 600 characters'],
    },
    status: {
      type: String,
      enum: [
        'pending',
        'approved',
        'rejected',
        'cancelled',
        'cancellation_requested',
      ],
      default: 'pending',
      index: true,
    },
    cancellationReason: {
      type: String,
      trim: true,
      maxlength: 400,
      default: '',
    },
    adminNote: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
    cancellationReviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null,
    },
    cancellationReviewedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

leaveRequestSchema.index({ status: 1, startDate: -1, createdAt: -1 });
leaveRequestSchema.index({ teacherId: 1, startDate: 1, endDate: 1 });

module.exports = mongoose.model('LeaveRequest', leaveRequestSchema);
