export type AttendanceStatus =
  | 'not_checked_in'
  | 'present'
  | 'late'
  | 'absent'
  | 'on_leave';

export type CheckOutStatus =
  | 'pending'
  | 'checked_out'
  | 'early_departure'
  | 'missed';

export type LeaveCategory = 'casual' | 'sick' | 'emergency' | 'other';

export type LeaveStatus =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'cancelled'
  | 'cancellation_requested';

export type CorrectionType = 'missed_check_in' | 'missed_check_out';
export type CorrectionStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

export interface GpsEventMeta {
  lat?: number | null;
  lng?: number | null;
  accuracy?: number | null;
  distanceMeters?: number | null;
  method: 'gps' | 'unverified_gps' | 'unavailable' | 'admin_exception' | 'admin_correction';
  status?: 'verified' | 'unverified' | 'unavailable' | 'admin_exception' | 'admin_correction';
  verifiedAt?: string | null;
  note?: string;
}

export interface AttendanceTeacherPublic {
  id: string;
  facultyId: string;
  fullName: string;
  designation: string;
  photoUrl: string;
  cropCoordinates?: {
    bgX?: number;
    bgY?: number;
    bgSize?: string;
  };
}

export interface AttendanceTeacherAdmin extends AttendanceTeacherPublic {
  pinConfigured: boolean;
  pinUpdatedAt?: string;
  isActive: boolean;
  isArchived: boolean;
  archivedAt?: string | null;
  linkedPublicTeacherId?: string | null;
  publicLinkStatus?: 'linked' | 'unlinked' | 'needs_review';
  publicLinkReason?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface AttendanceSettings {
  _id?: string;
  campusName: string;
  campusLatitude: number | null;
  campusLongitude: number | null;
  allowedRadiusMeters: number;
  maxGpsAccuracyMeters: number;
  expectedArrivalTime: string;
  lateThresholdTime: string;
  expectedDepartureTime: string;
  timezone: string;
}

export interface AttendanceRecord {
  _id: string;
  teacherId: string | { _id: string; facultyId: string; fullName: string; designation?: string };
  attendanceDate: string;
  status: AttendanceStatus;
  checkInAt?: string | null;
  checkOutAt?: string | null;
  checkOutStatus: CheckOutStatus;
  isEarlyDeparture: boolean;
  missingDeparture?: boolean;
  workedMinutes: number;
  checkInGps?: GpsEventMeta | null;
  checkOutGps?: GpsEventMeta | null;
  isCorrected: boolean;
  originalSnapshot?: {
    status?: string | null;
    checkInAt?: string | null;
    checkOutAt?: string | null;
    checkOutStatus?: string | null;
    isEarlyDeparture?: boolean;
    capturedAt?: string | null;
  } | null;
  adminNote?: string;
}

export interface AttendanceCorrectionRequest {
  _id: string;
  teacherId: string | AttendanceTeacherPublic & { _id?: string };
  attendanceRecordId?: string | null;
  attendanceDate: string;
  correctionType: CorrectionType;
  requestedTime: string;
  requestedTimeLabel: string;
  reason: string;
  status: CorrectionStatus;
  originalSnapshot?: {
    status?: string;
    checkInAt?: string | null;
    checkOutAt?: string | null;
  };
  adminNote?: string;
  reviewedBy?: { _id: string; name: string; email: string } | null;
  reviewedAt?: string | null;
  createdAt: string;
}

export interface LeaveRequest {
  _id: string;
  teacherId: string | AttendanceTeacherPublic & { _id?: string };
  category: LeaveCategory;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: LeaveStatus;
  cancellationReason?: string;
  adminNote?: string;
  reviewedBy?: { _id: string; name: string; email: string } | null;
  reviewedAt?: string | null;
  createdAt: string;
}

export interface TeacherKioskStatusPayload {
  teacherActionToken?: string;
  teacher: AttendanceTeacherPublic;
  serverDatePKT: string;
  serverTimePKT: string;
  serverHourPKT: number;
  serverMinutePKT: number;
  settings: {
    campusName: string;
    gpsConfigured: boolean;
    allowedRadiusMeters: number;
    maxGpsAccuracyMeters: number;
    expectedArrivalTime: string;
    lateThresholdTime: string;
    expectedDepartureTime: string;
    timezone: string;
  };
  today: {
    attendanceDate: string;
    status: AttendanceStatus;
    checkInAt: string | null;
    checkInLabel: string;
    checkOutAt: string | null;
    checkOutLabel: string;
    checkOutStatus: CheckOutStatus;
    isEarlyDeparture: boolean;
    missingDeparture?: boolean;
    workedMinutes: number;
    isCorrected: boolean;
    leaveCategory: LeaveCategory | null;
    canCheckIn: boolean;
    canCheckOut: boolean;
    canMarkArrival?: boolean;
    canMarkDeparture?: boolean;
    isCompleted: boolean;
  };
  recentRecords: AttendanceRecord[];
  correctionRequests: AttendanceCorrectionRequest[];
  leaveRequests: LeaveRequest[];
}

export interface AttendanceDashboardOverview {
  date: string;
  serverDatePKT: string;
  serverTimePKT: string;
  kpis: {
    totalRegistered: number;
    presentToday: number;
    lateArrivals: number;
    absentConfirmed: number;
    currentlyOnDuty: number;
    notCheckedOut: number;
    onApprovedLeave: number;
    notCheckedIn: number;
  };
  pendingCounts: {
    corrections: number;
    leaves: number;
    cancellations: number;
  };
  settings: AttendanceSettings;
}

export interface DailyAttendanceRow {
  teacherId: string;
  facultyId: string;
  fullName: string;
  designation: string;
  photoUrl: string;
  cropCoordinates?: {
    bgX?: number;
    bgY?: number;
    bgSize?: string;
  };
  isActive: boolean;
  isArchived: boolean;
  attendanceDate: string;
  recordId: string | null;
  status: AttendanceStatus;
  checkInAt: string | null;
  checkInLabel: string;
  checkOutAt: string | null;
  checkOutLabel: string;
  checkOutStatus: CheckOutStatus;
  isEarlyDeparture: boolean;
  missingDeparture?: boolean;
  workedMinutes: number;
  isCorrected: boolean;
  originalSnapshot?: AttendanceRecord['originalSnapshot'];
  checkInGps?: GpsEventMeta | null;
  checkOutGps?: GpsEventMeta | null;
  leaveCategory?: LeaveCategory | null;
  adminNote?: string;
}

export interface MonthlyAttendanceSummaryRow {
  teacherId: string;
  facultyId: string;
  fullName: string;
  designation: string;
  photoUrl: string;
  cropCoordinates?: {
    bgX?: number;
    bgY?: number;
    bgSize?: string;
  };
  isActive: boolean;
  presentDays: number;
  lateDays: number;
  absentDays: number;
  leaveDays: number;
  missedCheckOuts: number;
  earlyDepartures: number;
  totalWorkedMinutes: number;
  onTimeRate: number;
}

export interface AttendanceAuditLog {
  _id: string;
  actorType?: 'admin' | 'system';
  actorName: string;
  actionType: string;
  targetType: string;
  targetId: string;
  teacherName?: string;
  beforeState?: Record<string, unknown> | null;
  afterState?: Record<string, unknown> | null;
  note?: string;
  ipAddress?: string;
  createdAt: string;
}
