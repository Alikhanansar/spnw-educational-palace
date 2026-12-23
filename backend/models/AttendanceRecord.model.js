const mongoose = require('mongoose');

const gpsEventSchema = new mongoose.Schema(
  {
    lat: { type: Number, default: null },
    lng: { type: Number, default: null },
    accuracy: { type: Number, default: null },
    distanceMeters: { type: Number, default: null },
    method: {
      type: String,
      enum: ['gps', 'unverified_gps', 'unavailable', 'admin_exception', 'admin_correction'],
      default: 'gps',
    },
    status: {
      type: String,
      enum: ['verified', 'unverified', 'unavailable', 'admin_exception', 'admin_correction'],
      default: 'unavailable',
    },
    verifiedAt: { type: Date, default: null },
    note: { type: String, trim: true, maxlength: 400, default: '' },
  },
  { _id: false }
);

const originalSnapshotSchema = new mongoose.Schema(
  {
    status: { type: String, default: null },
    checkInAt: { type: Date, default: null },
    checkOutAt: { type: Date, default: null },
    checkOutStatus: { type: String, default: null },
    isEarlyDeparture: { type: Boolean, default: false },
    capturedAt: { type: Date, default: null },
  },
  { _id: false }
);

const attendanceRecordSchema = new mongoose.Schema(
  {
    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AttendanceTeacher',
      required: true,
      index: true,
    },
    attendanceDate: {
      type: String,
      required: true,
      match: [/^\d{4}-\d{2}-\d{2}$/, 'attendanceDate must be YYYY-MM-DD'],
      index: true,
    },
    status: {
      type: String,
      enum: ['not_checked_in', 'present', 'late', 'absent', 'on_leave'],
      default: 'not_checked_in',
      index: true,
    },
    checkInAt: {
      type: Date,
      default: null,
    },
    checkOutAt: {
      type: Date,
      default: null,
    },
    checkOutStatus: {
      type: String,
      enum: ['pending', 'checked_out', 'early_departure', 'missed'],
      default: 'pending',
    },
    isEarlyDeparture: {
      type: Boolean,
      default: false,
    },
    workedMinutes: {
      type: Number,
      default: 0,
      min: 0,
    },
    checkInGps: {
      type: gpsEventSchema,
      default: null,
    },
    checkOutGps: {
      type: gpsEventSchema,
      default: null,
    },
    isCorrected: {
      type: Boolean,
      default: false,
    },
    originalSnapshot: {
      type: originalSnapshotSchema,
      default: null,
    },
    missingDeparture: {
      type: Boolean,
      default: false,
    },
    correctedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null,
    },
    correctedAt: {
      type: Date,
      default: null,
    },
    leaveRequestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'LeaveRequest',
      default: null,
    },
    adminNote: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    confirmedBy: {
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

attendanceRecordSchema.index({ teacherId: 1, attendanceDate: 1 }, { unique: true });
attendanceRecordSchema.index({ attendanceDate: 1, status: 1 });

module.exports = mongoose.model('AttendanceRecord', attendanceRecordSchema);
