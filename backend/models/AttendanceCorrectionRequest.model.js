const mongoose = require('mongoose');

const attendanceCorrectionRequestSchema = new mongoose.Schema(
  {
    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AttendanceTeacher',
      required: true,
      index: true,
    },
    attendanceRecordId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AttendanceRecord',
      default: null,
    },
    attendanceDate: {
      type: String,
      required: true,
      match: [/^\d{4}-\d{2}-\d{2}$/, 'attendanceDate must be YYYY-MM-DD'],
      index: true,
    },
    correctionType: {
      type: String,
      enum: ['missed_check_in', 'missed_check_out'],
      required: true,
    },
    requestedTime: {
      type: Date,
      required: true,
    },
    requestedTimeLabel: {
      type: String,
      required: true,
      trim: true,
    },
    reason: {
      type: String,
      required: [true, 'Reason for correction is required'],
      trim: true,
      minlength: [5, 'Please provide at least 5 characters explaining the reason'],
      maxlength: [600, 'Reason cannot exceed 600 characters'],
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'cancelled'],
      default: 'pending',
      index: true,
    },
    originalSnapshot: {
      status: { type: String, default: 'not_checked_in' },
      checkInAt: { type: Date, default: null },
      checkOutAt: { type: Date, default: null },
    },
    adminNote: {
      type: String,
      trim: true,
      maxlength: [500, 'Admin note cannot exceed 500 characters'],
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
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

attendanceCorrectionRequestSchema.index({ status: 1, attendanceDate: -1, createdAt: -1 });
attendanceCorrectionRequestSchema.index({ teacherId: 1, createdAt: -1 });
attendanceCorrectionRequestSchema.index({
  teacherId: 1,
  attendanceDate: 1,
  correctionType: 1,
  status: 1,
});

module.exports = mongoose.model(
  'AttendanceCorrectionRequest',
  attendanceCorrectionRequestSchema
);
