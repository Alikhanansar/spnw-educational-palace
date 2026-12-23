const mongoose = require('mongoose');

const attendanceTeacherSchema = new mongoose.Schema(
  {
    facultyId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      index: true,
    },
    fullName: {
      type: String,
      required: [true, 'Teacher full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    designation: {
      type: String,
      required: [true, 'Designation is required'],
      trim: true,
      minlength: [2, 'Designation must be at least 2 characters'],
      maxlength: [120, 'Designation cannot exceed 120 characters'],
      default: 'English Language Instructor',
    },
    photoUrl: {
      type: String,
      trim: true,
      default: '',
    },
    photoPublicId: {
      type: String,
      trim: true,
      default: '',
    },
    cropCoordinates: {
      bgX: { type: Number },
      bgY: { type: Number },
      bgSize: { type: String },
    },
    pinHash: {
      type: String,
      required: true,
      select: false,
    },
    pinDigest: {
      type: String,
      required: true,
      unique: true,
      select: false,
    },
    pinUpdatedAt: {
      type: Date,
      default: Date.now,
    },
    failedPinAttempts: {
      type: Number,
      default: 0,
      select: false,
    },
    pinLockedUntil: {
      type: Date,
      default: null,
      select: false,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    isArchived: {
      type: Boolean,
      default: false,
      index: true,
    },
    archivedAt: {
      type: Date,
      default: null,
    },
    linkedPublicTeacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Teacher',
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

attendanceTeacherSchema.index({ isActive: 1, isArchived: 1, fullName: 1 });

attendanceTeacherSchema.methods.toPublicSummary = function toPublicSummary() {
  const hasCrop =
    this.cropCoordinates &&
    typeof this.cropCoordinates.bgX === 'number' &&
    typeof this.cropCoordinates.bgY === 'number';
  return {
    id: this._id.toString(),
    facultyId: this.facultyId,
    fullName: this.fullName,
    designation: this.designation,
    photoUrl: this.photoUrl,
    ...(hasCrop ? { cropCoordinates: this.cropCoordinates } : {}),
  };
};

attendanceTeacherSchema.methods.toAdminObject = function toAdminObject() {
  const hasCrop =
    this.cropCoordinates &&
    typeof this.cropCoordinates.bgX === 'number' &&
    typeof this.cropCoordinates.bgY === 'number';
  return {
    id: this._id.toString(),
    facultyId: this.facultyId,
    fullName: this.fullName,
    designation: this.designation,
    photoUrl: this.photoUrl,
    ...(hasCrop ? { cropCoordinates: this.cropCoordinates } : {}),
    pinConfigured: true,
    pinUpdatedAt: this.pinUpdatedAt,
    isActive: this.isActive,
    isArchived: this.isArchived,
    archivedAt: this.archivedAt,
    linkedPublicTeacherId: this.linkedPublicTeacherId
      ? this.linkedPublicTeacherId.toString()
      : null,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

module.exports = mongoose.model('AttendanceTeacher', attendanceTeacherSchema);
