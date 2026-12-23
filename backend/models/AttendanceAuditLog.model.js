const mongoose = require('mongoose');

const attendanceAuditLogSchema = new mongoose.Schema(
  {
    actorAdminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: false,
      default: null,
      index: true,
    },
    actorType: {
      type: String,
      enum: ['admin', 'system', 'teacher'],
      default: 'admin',
    },
    actorName: {
      type: String,
      required: true,
      trim: true,
    },
    actionType: {
      type: String,
      required: true,
      enum: [
        'TEACHER_CREATED',
        'TEACHER_UPDATED',
        'TEACHER_PIN_RESET',
        'TEACHER_ACTIVATED',
        'TEACHER_DEACTIVATED',
        'TEACHER_ARCHIVED',
        'TEACHER_DELETED',
        'TEACHER_METADATA_SYNCED',
        'ABSENCE_CONFIRMED',
        'ATTENDANCE_CORRECTED',
        'AUTO_ABSENCE_PROCESSED',
        'AUTO_LEAVE_MARKED',
        'MISSING_DEPARTURE_FLAGGED',
        'GPS_EXCEPTION_APPROVED',
        'CORRECTION_REQUESTED',
        'CORRECTION_CANCELLED',
        'CORRECTION_APPROVED',
        'CORRECTION_REJECTED',
        'LEAVE_APPROVED',
        'LEAVE_REJECTED',
        'LEAVE_CANCELLATION_APPROVED',
        'LEAVE_CANCELLATION_REJECTED',
        'SETTINGS_UPDATED',
      ],
      index: true,
    },
    targetType: {
      type: String,
      required: true,
      enum: [
        'teacher',
        'attendance_record',
        'correction_request',
        'leave_request',
        'settings',
        'system',
      ],
    },
    targetId: {
      type: String,
      required: true,
      trim: true,
    },
    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AttendanceTeacher',
      default: null,
      index: true,
    },
    teacherName: {
      type: String,
      trim: true,
      default: '',
    },
    beforeState: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    afterState: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    note: {
      type: String,
      trim: true,
      maxlength: 600,
      default: '',
    },
    ipAddress: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    versionKey: false,
  }
);

attendanceAuditLogSchema.index({ createdAt: -1 });
attendanceAuditLogSchema.index({ teacherId: 1, createdAt: -1 });

module.exports = mongoose.model('AttendanceAuditLog', attendanceAuditLogSchema);
