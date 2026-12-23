const mongoose = require('mongoose');

const attendanceJobRunSchema = new mongoose.Schema(
  {
    attendanceDate: {
      type: String,
      required: true,
      unique: true,
      match: [/^\d{4}-\d{2}-\d{2}$/, 'attendanceDate must be YYYY-MM-DD'],
      index: true,
    },
    status: {
      type: String,
      enum: ['completed', 'failed'],
      default: 'completed',
    },
    source: {
      type: String,
      enum: ['scheduler', 'catchup', 'manual'],
      default: 'scheduler',
    },
    processedAt: {
      type: Date,
      default: Date.now,
    },
    absentCount: { type: Number, default: 0 },
    leaveCount: { type: Number, default: 0 },
    preservedCount: { type: Number, default: 0 },
    missingDepartureCount: { type: Number, default: 0 },
    skippedCorrectedCount: { type: Number, default: 0 },
    note: { type: String, trim: true, default: '' },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

attendanceJobRunSchema.index({ status: 1, attendanceDate: -1 });

module.exports = mongoose.model('AttendanceJobRun', attendanceJobRunSchema);
