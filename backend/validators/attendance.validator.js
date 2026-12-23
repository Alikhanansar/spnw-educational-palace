const { z } = require('zod');

const pinSchema = z
  .string({ required_error: '4-digit PIN is required' })
  .trim()
  .regex(/^\d{4}$/, 'PIN must be exactly 4 digits');

const dateStringSchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format');

const hhmmSchema = z
  .string()
  .trim()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Time must be in 24-hour HH:mm format');

const gpsPayloadSchema = z
  .object({
    lat: z.coerce.number().min(-90, 'Invalid latitude').max(90, 'Invalid latitude').optional(),
    lng: z.coerce.number().min(-180, 'Invalid longitude').max(180, 'Invalid longitude').optional(),
    accuracy: z.coerce.number().min(0).max(10000).optional(),
  })
  .optional()
  .default({});

const attendanceActionSchema = z
  .object({
    gps: gpsPayloadSchema.optional(),
    lat: z.coerce.number().min(-90, 'Invalid latitude').max(90, 'Invalid latitude').optional(),
    lng: z.coerce.number().min(-180, 'Invalid longitude').max(180, 'Invalid longitude').optional(),
    accuracy: z.coerce.number().min(0).max(10000).optional(),
  })
  .optional()
  .default({});

const verifyPinSchema = z.object({
  teacherId: z.string().trim().min(10, 'Valid teacher selection is required'),
  pin: pinSchema,
});

const createCorrectionRequestSchema = z
  .object({
    attendanceRecordId: z.string().trim().min(10, 'Valid attendance record ID is required').optional(),
    attendanceDate: dateStringSchema.optional(),
    correctionType: z
      .enum(['missed_check_in', 'missed_check_out'])
      .optional()
      .default('missed_check_out'),
    requestedTime: hhmmSchema,
    reason: z
      .string()
      .trim()
      .min(5, 'Reason must be at least 5 characters')
      .max(600, 'Reason cannot exceed 600 characters'),
  })
  .refine((val) => Boolean(val.attendanceRecordId || val.attendanceDate), {
    message: 'Attendance record or date is required for a correction request.',
  });

const createLeaveRequestSchema = z.object({
  category: z.enum(['casual', 'sick', 'emergency', 'other']).optional().default('casual'),
  startDate: dateStringSchema,
  endDate: dateStringSchema,
  reason: z
    .string()
    .trim()
    .min(3, 'Reason must be at least 3 characters')
    .max(600, 'Reason cannot exceed 600 characters'),
});

const cancelLeaveRequestSchema = z.object({
  cancellationReason: z
    .string()
    .trim()
    .max(400, 'Cancellation reason cannot exceed 400 characters')
    .optional()
    .default(''),
});

const createAttendanceTeacherSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name cannot exceed 100 characters'),
  designation: z
    .string()
    .trim()
    .min(2, 'Designation must be at least 2 characters')
    .max(120, 'Designation cannot exceed 120 characters')
    .default('English Language Instructor'),
  pin: pinSchema.optional(),
  isActive: z
    .union([z.boolean(), z.enum(['true', 'false'])])
    .transform((v) => (typeof v === 'boolean' ? v : v === 'true'))
    .optional()
    .default(true),
  linkedPublicTeacherId: z.string().trim().optional().nullable(),
});

const updateAttendanceTeacherSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name cannot exceed 100 characters')
    .optional(),
  designation: z
    .string()
    .trim()
    .min(2, 'Designation must be at least 2 characters')
    .max(120, 'Designation cannot exceed 120 characters')
    .optional(),
  isActive: z
    .union([z.boolean(), z.enum(['true', 'false'])])
    .transform((v) => (typeof v === 'boolean' ? v : v === 'true'))
    .optional(),
});

const resetTeacherPinSchema = z.object({
  pin: pinSchema.optional(),
});

const confirmAbsentSchema = z.object({
  teacherId: z.string().trim().min(10, 'Valid teacherId is required'),
  attendanceDate: dateStringSchema,
  note: z.string().trim().max(500).optional().default(''),
});

const manualGpsExceptionSchema = z.object({
  teacherId: z.string().trim().min(10, 'Valid teacherId is required'),
  attendanceDate: dateStringSchema,
  eventType: z.enum(['check_in', 'check_out']),
  time: hhmmSchema,
  note: z
    .string()
    .trim()
    .min(5, 'Administrative audit note is required for GPS exceptions')
    .max(500),
});

const adminCorrectAttendanceSchema = z
  .object({
    teacherId: z.string().trim().min(10, 'Valid teacherId is required'),
    attendanceDate: dateStringSchema,
    status: z.enum(['present', 'late', 'absent', 'on_leave']).optional(),
    arrivalTime: hhmmSchema.nullable().optional(),
    departureTime: hhmmSchema.nullable().optional(),
    reason: z
      .string()
      .trim()
      .min(3, 'Explanation reason is required for manual corrections')
      .max(500, 'Reason cannot exceed 500 characters'),
  })
  .refine(
    (val) =>
      val.status !== undefined ||
      val.arrivalTime !== undefined ||
      val.departureTime !== undefined,
    { message: 'Provide a corrected status, Arrival time, or Departure time.' }
  );

const reviewDecisionSchema = z.object({
  decision: z.enum(['approve', 'reject']),
  adminNote: z.string().trim().max(500).optional().default(''),
});

const updateSettingsSchema = z.object({
  campusName: z.string().trim().min(2).max(120).optional(),
  campusLatitude: z.coerce.number().min(-90).max(90).nullable().optional(),
  campusLongitude: z.coerce.number().min(-180).max(180).nullable().optional(),
  allowedRadiusMeters: z.coerce.number().min(20).max(2000).optional(),
  maxGpsAccuracyMeters: z.coerce.number().min(10).max(500).optional(),
  expectedArrivalTime: hhmmSchema.optional(),
  lateThresholdTime: hhmmSchema.optional(),
  expectedDepartureTime: hhmmSchema.optional(),
});

module.exports = {
  gpsPayloadSchema,
  attendanceActionSchema,
  verifyPinSchema,
  createCorrectionRequestSchema,
  createLeaveRequestSchema,
  cancelLeaveRequestSchema,
  createAttendanceTeacherSchema,
  updateAttendanceTeacherSchema,
  resetTeacherPinSchema,
  confirmAbsentSchema,
  manualGpsExceptionSchema,
  adminCorrectAttendanceSchema,
  reviewDecisionSchema,
  updateSettingsSchema,
};
