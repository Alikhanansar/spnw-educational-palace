const mongoose = require('mongoose');

const attendanceSettingsSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'default',
      unique: true,
      immutable: true,
    },
    campusName: {
      type: String,
      trim: true,
      default: 'SPNW Educational Palace',
    },
    campusLatitude: {
      type: Number,
      default: null,
      min: -90,
      max: 90,
    },
    campusLongitude: {
      type: Number,
      default: null,
      min: -180,
      max: 180,
    },
    allowedRadiusMeters: {
      type: Number,
      default: 150,
      min: 20,
      max: 2000,
    },
    maxGpsAccuracyMeters: {
      type: Number,
      default: 75,
      min: 10,
      max: 500,
    },
    expectedArrivalTime: {
      type: String,
      default: '15:00',
      match: /^\d{2}:\d{2}$/,
    },
    lateThresholdTime: {
      type: String,
      default: '16:00',
      match: /^\d{2}:\d{2}$/,
    },
    expectedDepartureTime: {
      type: String,
      default: '19:00',
      match: /^\d{2}:\d{2}$/,
    },
    timezone: {
      type: String,
      default: 'Asia/Karachi',
    },
    updatedBy: {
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

module.exports = mongoose.model('AttendanceSettings', attendanceSettingsSchema);
