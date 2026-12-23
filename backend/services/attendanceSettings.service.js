const AttendanceSettings = require('../models/AttendanceSettings.model');
const AttendanceAuditLog = require('../models/AttendanceAuditLog.model');
const env = require('../config/env');

const DEFAULT_LATE_THRESHOLD_TIME = '16:00';

const getOrInitSettings = async () => {
  let settings = await AttendanceSettings.findOne({ singletonKey: 'default' });
  if (!settings) {
    settings = await AttendanceSettings.create({
      singletonKey: 'default',
      campusName: 'SPNW Educational Palace',
      campusLatitude: env.attendance.campusLatitude,
      campusLongitude: env.attendance.campusLongitude,
      allowedRadiusMeters: env.attendance.allowedRadiusMeters,
      maxGpsAccuracyMeters: env.attendance.maxGpsAccuracyMeters,
      expectedArrivalTime: '15:00',
      lateThresholdTime: DEFAULT_LATE_THRESHOLD_TIME,
      expectedDepartureTime: '19:00',
      timezone: 'Asia/Karachi',
    });
  } else if (
    (settings.campusLatitude === null || settings.campusLongitude === null) &&
    env.attendance.campusLatitude !== null &&
    env.attendance.campusLongitude !== null
  ) {
    settings.campusLatitude = env.attendance.campusLatitude;
    settings.campusLongitude = env.attendance.campusLongitude;
    await settings.save();
  }

  return settings;
};

const updateSettings = async (payload, admin, ipAddress = '') => {
  const settings = await getOrInitSettings();
  const beforeState = {
    campusName: settings.campusName,
    campusLatitude: settings.campusLatitude,
    campusLongitude: settings.campusLongitude,
    allowedRadiusMeters: settings.allowedRadiusMeters,
    maxGpsAccuracyMeters: settings.maxGpsAccuracyMeters,
    expectedArrivalTime: settings.expectedArrivalTime,
    lateThresholdTime: settings.lateThresholdTime,
    expectedDepartureTime: settings.expectedDepartureTime,
  };

  Object.assign(settings, payload);
  settings.updatedBy = admin._id;
  await settings.save();

  const afterState = {
    campusName: settings.campusName,
    campusLatitude: settings.campusLatitude,
    campusLongitude: settings.campusLongitude,
    allowedRadiusMeters: settings.allowedRadiusMeters,
    maxGpsAccuracyMeters: settings.maxGpsAccuracyMeters,
    expectedArrivalTime: settings.expectedArrivalTime,
    lateThresholdTime: settings.lateThresholdTime,
    expectedDepartureTime: settings.expectedDepartureTime,
  };

  await AttendanceAuditLog.create({
    actorAdminId: admin._id,
    actorName: admin.name,
    actionType: 'SETTINGS_UPDATED',
    targetType: 'settings',
    targetId: settings._id.toString(),
    beforeState,
    afterState,
    note: 'Updated campus GPS or shift configuration',
    ipAddress,
  });

  return settings.toObject();
};

module.exports = {
  getOrInitSettings,
  updateSettings,
};
