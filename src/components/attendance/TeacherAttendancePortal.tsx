'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Delete,
  FileEdit,
  Loader2,
  Lock,
  LogOut,
  MapPin,
  RefreshCw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { AttendanceTeacherPublic, TeacherKioskStatusPayload } from '@/types';
import { attendancePublicService } from '@/services';
import {
  AttendanceStatusBadge,
  TeacherAvatar,
} from '@/components/admin/attendance/AttendanceStatusBadge';

const formatScheduleTime = (time24: string) => {
  const [hour, minute] = time24.split(':').map(Number);
  const period = hour >= 12 ? 'PM' : 'AM';
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${period}`;
};

const karachiDateFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Karachi',
  weekday: 'long',
  year: 'numeric',
  month: 'short',
  day: 'numeric',
});

const karachiTimeFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Karachi',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
});

const getLiveKarachiDateTime = () => {
  const now = new Date();
  return {
    dateLabel: karachiDateFormatter.format(now),
    timeLabel: karachiTimeFormatter.format(now),
  };
};

const getOptionalBrowserGps = (): Promise<{
  gps?: { lat: number; lng: number; accuracy?: number };
  unavailableReason?: string;
}> => {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    return Promise.resolve({ unavailableReason: 'Location API unavailable on this device' });
  }
  return new Promise((resolve) => {
    let settled = false;
    const finish = (val: {
      gps?: { lat: number; lng: number; accuracy?: number };
      unavailableReason?: string;
    }) => {
      if (!settled) {
        settled = true;
        resolve(val);
      }
    };
    const timer = setTimeout(() => {
      finish({ unavailableReason: 'Location request timed out' });
    }, 3500);
    try {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          clearTimeout(timer);
          finish({
            gps: {
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              accuracy: pos.coords.accuracy,
            },
          });
        },
        () => {
          clearTimeout(timer);
          finish({ unavailableReason: 'Location permission denied or unavailable' });
        },
        { enableHighAccuracy: true, timeout: 3000, maximumAge: 60000 }
      );
    } catch {
      clearTimeout(timer);
      finish({ unavailableReason: 'Location unavailable' });
    }
  });
};

export default function TeacherAttendancePortal() {
  const [teachers, setTeachers] = useState<AttendanceTeacherPublic[]>([]);
  const [loadingTeachers, setLoadingTeachers] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [selectedTeacher, setSelectedTeacher] =
    useState<AttendanceTeacherPublic | null>(null);

  // PIN verification state
  const [pin, setPin] = useState('');
  const [verifyingPin, setVerifyingPin] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);

  // Authenticated Teacher Kiosk Session (short-lived server token)
  const [kioskToken, setKioskToken] = useState<string | null>(null);
  const [portalData, setPortalData] =
    useState<TeacherKioskStatusPayload | null>(null);

  // Live PKT clock display (null during SSR & initial hydration so HTML matches)
  const [liveClock, setLiveClock] = useState<{
    dateLabel: string;
    timeLabel: string;
  } | null>(null);

  // Attendance actions
  const [submittingAction, setSubmittingAction] = useState(false);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // Leave request form state
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [leaveStartDate, setLeaveStartDate] = useState('');
  const [leaveEndDate, setLeaveEndDate] = useState('');
  const [leaveReason, setLeaveReason] = useState('');

  // Forgotten check-out correction request state
  const [showCorrectionForm, setShowCorrectionForm] = useState(false);
  const [correctionRecordId, setCorrectionRecordId] = useState('');
  const [correctionDate, setCorrectionDate] = useState('');
  const [correctionTime, setCorrectionTime] = useState('19:00');
  const [correctionReason, setCorrectionReason] = useState('');
  const [gpsStatusNote, setGpsStatusNote] = useState<string | null>(null);

  useEffect(() => {
    const updateClock = () => {
      const next = getLiveKarachiDateTime();
      setLiveClock((prev) =>
        prev &&
        prev.dateLabel === next.dateLabel &&
        prev.timeLabel === next.timeLabel
          ? prev
          : next
      );
    };

    const initialTimer = setTimeout(updateClock, 0);
    const intervalTimer = setInterval(updateClock, 1000);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, []);

  const loadTeachers = useCallback(async () => {
    setLoadingTeachers(true);
    setLoadError(null);
    try {
      const list = await attendancePublicService.listTeachers();
      setTeachers(list);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Unable to load faculty list right now.'
      );
    } finally {
      setLoadingTeachers(false);
    }
  }, []);

  useEffect(() => {
    loadTeachers();
  }, [loadTeachers]);

  const handleResetSession = useCallback(() => {
    setSelectedTeacher(null);
    setPin('');
    setPinError(null);
    setKioskToken(null);
    setPortalData(null);
    setActionSuccess(null);
    setActionError(null);
    setShowLeaveForm(false);
    setShowCorrectionForm(false);
    setCorrectionRecordId('');
    setCorrectionDate('');
    setCorrectionReason('');
    setGpsStatusNote(null);
  }, []);

  const handleSessionExpiredFallback = useCallback((err: unknown) => {
    const message = err instanceof Error ? err.message : '';
    if (
      message.toLowerCase().includes('session expired') ||
      message.toLowerCase().includes('unauthorized')
    ) {
      setKioskToken(null);
      setPortalData(null);
      setPin('');
      setPinError(
        'Your verification session expired. Please re-enter your 4-digit PIN.'
      );
      return true;
    }
    return false;
  }, []);

  const handleVerifyPin = useCallback(
    async (enteredPin: string) => {
      if (!selectedTeacher || enteredPin.length !== 4 || verifyingPin) return;
      setVerifyingPin(true);
      setPinError(null);
      try {
        const result = await attendancePublicService.verifyPin(
          selectedTeacher.id,
          enteredPin
        );
        setKioskToken(result.teacherActionToken || null);
        setPortalData(result);
        setLeaveStartDate(result.serverDatePKT);
        setLeaveEndDate(result.serverDatePKT);
        setActionSuccess(null);
        setActionError(null);
      } catch (err) {
        setPinError(
          err instanceof Error ? err.message : 'PIN verification failed.'
        );
        setPin('');
      } finally {
        setVerifyingPin(false);
      }
    },
    [selectedTeacher, verifyingPin]
  );

  const handleKeypadDigit = useCallback(
    (digit: string) => {
      if (verifyingPin || !selectedTeacher || portalData) return;
      if (pin.length >= 4) return;
      const next = `${pin}${digit}`;
      setPin(next);
      setPinError(null);
      if (next.length === 4) {
        void handleVerifyPin(next);
      }
    },
    [verifyingPin, selectedTeacher, portalData, pin, handleVerifyPin]
  );

  // Support physical keyboard entry during PIN verification
  useEffect(() => {
    if (!selectedTeacher || portalData) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key)) {
        e.preventDefault();
        handleKeypadDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        setPin((prev) => prev.slice(0, -1));
      } else if (e.key === 'Enter' && pin.length === 4) {
        e.preventDefault();
        void handleVerifyPin(pin);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedTeacher, portalData, pin, handleKeypadDigit, handleVerifyPin]);

  const handleArrival = async () => {
    if (!kioskToken || submittingAction || !portalData?.today.canCheckIn) return;
    setSubmittingAction(true);
    setActionError(null);
    setActionSuccess(null);
    setGpsStatusNote(null);
    try {
      const loc = await getOptionalBrowserGps();
      if (!loc.gps && loc.unavailableReason) {
        setGpsStatusNote(`${loc.unavailableReason} — recorded using server time.`);
      }
      const updated = await attendancePublicService.recordArrival(
        kioskToken,
        loc.gps
      );
      setPortalData(updated);
      setActionSuccess(
        `Arrival recorded at ${updated.today.checkInLabel} PKT (${
          updated.today.status === 'late' ? 'Late' : 'Present'
        }).`
      );
    } catch (err) {
      if (!handleSessionExpiredFallback(err)) {
        setActionError(
          err instanceof Error ? err.message : 'Unable to record Arrival.'
        );
      }
    } finally {
      setSubmittingAction(false);
    }
  };

  const handleDeparture = async () => {
    if (!kioskToken || submittingAction || !portalData?.today.canCheckOut) return;
    setSubmittingAction(true);
    setActionError(null);
    setActionSuccess(null);
    setGpsStatusNote(null);
    try {
      const loc = await getOptionalBrowserGps();
      if (!loc.gps && loc.unavailableReason) {
        setGpsStatusNote(`${loc.unavailableReason} — recorded using server time.`);
      }
      const updated = await attendancePublicService.recordDeparture(
        kioskToken,
        loc.gps
      );
      setPortalData(updated);
      setActionSuccess(
        `Departure recorded at ${updated.today.checkOutLabel} PKT. Have a good evening!`
      );
    } catch (err) {
      if (!handleSessionExpiredFallback(err)) {
        setActionError(
          err instanceof Error ? err.message : 'Unable to record Departure.'
        );
      }
    } finally {
      setSubmittingAction(false);
    }
  };

  const handleSubmitCorrection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!kioskToken || submittingAction) return;
    setSubmittingAction(true);
    setActionError(null);
    setActionSuccess(null);
    try {
      const updated = await attendancePublicService.submitCorrectionRequest(
        kioskToken,
        {
          ...(correctionRecordId ? { attendanceRecordId: correctionRecordId } : {}),
          ...(correctionDate ? { attendanceDate: correctionDate } : {}),
          correctionType: 'missed_check_out',
          requestedTime: correctionTime,
          reason: correctionReason.trim(),
        }
      );
      setPortalData(updated);
      setCorrectionReason('');
      setCorrectionRecordId('');
      setCorrectionDate('');
      setShowCorrectionForm(false);
      setActionSuccess(
        'Forgotten check-out correction request submitted for Admin approval.'
      );
    } catch (err) {
      if (!handleSessionExpiredFallback(err)) {
        setActionError(
          err instanceof Error
            ? err.message
            : 'Failed to submit correction request.'
        );
      }
    } finally {
      setSubmittingAction(false);
    }
  };

  const handleCancelCorrection = async (id: string) => {
    if (!kioskToken || submittingAction) return;
    setSubmittingAction(true);
    setActionError(null);
    setActionSuccess(null);
    try {
      const updated = await attendancePublicService.cancelCorrectionRequest(
        kioskToken,
        id
      );
      setPortalData(updated);
      setActionSuccess('Pending correction request cancelled.');
    } catch (err) {
      if (!handleSessionExpiredFallback(err)) {
        setActionError(
          err instanceof Error
            ? err.message
            : 'Failed to cancel correction request.'
        );
      }
    } finally {
      setSubmittingAction(false);
    }
  };

  const handleSubmitLeave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!kioskToken || submittingAction) return;
    setSubmittingAction(true);
    setActionError(null);
    setActionSuccess(null);
    try {
      const updated = await attendancePublicService.submitLeaveRequest(
        kioskToken,
        {
          category: 'casual',
          startDate: leaveStartDate,
          endDate: leaveEndDate,
          reason: leaveReason.trim(),
        }
      );
      setPortalData(updated);
      setLeaveReason('');
      setShowLeaveForm(false);
      setActionSuccess('Leave request submitted for Administrator approval.');
    } catch (err) {
      if (!handleSessionExpiredFallback(err)) {
        setActionError(
          err instanceof Error ? err.message : 'Failed to submit leave request.'
        );
      }
    } finally {
      setSubmittingAction(false);
    }
  };

  const handleCancelLeave = async (id: string) => {
    if (!kioskToken || submittingAction) return;
    setSubmittingAction(true);
    setActionError(null);
    setActionSuccess(null);
    try {
      const updated = await attendancePublicService.cancelLeaveRequest(
        kioskToken,
        id,
        'Cancelled by teacher before approval'
      );
      setPortalData(updated);
      setActionSuccess('Pending leave request cancelled.');
    } catch (err) {
      if (!handleSessionExpiredFallback(err)) {
        setActionError(
          err instanceof Error ? err.message : 'Failed to cancel leave request.'
        );
      }
    } finally {
      setSubmittingAction(false);
    }
  };

  const filteredTeachers = teachers.filter((t) => {
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return (
      t.fullName.toLowerCase().includes(q) ||
      t.designation.toLowerCase().includes(q) ||
      t.facultyId.toLowerCase().includes(q)
    );
  });

  const canMarkArrival = Boolean(
    portalData?.today.canMarkArrival ?? portalData?.today.canCheckIn
  );
  const canMarkDeparture = Boolean(
    portalData?.today.canMarkDeparture ?? portalData?.today.canCheckOut
  );

  return (
    <div className="min-h-screen bg-[#F5F8FC] pb-14 font-sans">
      {/* SPNW Navy Header */}
      <div className="bg-[#061D35] text-white border-b border-[#082746] pt-24 pb-7 px-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F5B83D]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>SPNW Educational Palace • Faculty Portal</span>
            </div>
            <h1 className="font-sans text-2xl sm:text-3xl font-bold mt-1">
              Teacher Attendance
            </h1>
            <p className="text-xs text-slate-300 mt-1 min-h-4">
              {liveClock
                ? `${liveClock.dateLabel} • ${liveClock.timeLabel} PKT`
                : 'Pakistan Standard Time (PKT)'}
            </p>
          </div>
          {portalData && (
            <button
              type="button"
              onClick={handleResetSession}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer shrink-0 min-h-[44px]"
            >
              <LogOut className="w-4 h-4 text-[#F5B83D]" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-4 space-y-4">
        {/* STEP 1: TEACHER SELECTION */}
        {!selectedTeacher && (
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-sans text-lg sm:text-xl font-bold text-[#061D35]">
                  Select Your Name
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Choose your profile and enter your personal 4-digit PIN.
                </p>
              </div>
              <button
                type="button"
                onClick={loadTeachers}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-[#061D35] hover:bg-slate-50 w-fit cursor-pointer min-h-[40px]"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#D49B28]" />
                <span>Refresh</span>
              </button>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search teacher name..."
                aria-label="Search teacher name"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#061D35] focus:outline-none focus:ring-2 focus:ring-[#F5B83D]"
              />
            </div>

            {loadError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loadError}</span>
              </div>
            )}

            {loadingTeachers ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="w-7 h-7 animate-spin text-[#061D35]" />
              </div>
            ) : filteredTeachers.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500 border border-dashed border-slate-200 rounded-xl">
                No active teacher profiles found. Please contact the Administrator.
              </div>
            ) : (
              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-3">
                {filteredTeachers.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setSelectedTeacher(t);
                      setPin('');
                      setPinError(null);
                    }}
                    className="flex items-center sm:flex-col sm:text-center gap-3 sm:gap-2 p-3.5 sm:p-4 rounded-2xl border border-slate-200 hover:border-[#F5B83D] hover:bg-[#FFFDF6] transition-all cursor-pointer group min-h-[68px]"
                  >
                    <TeacherAvatar
                      photoUrl={t.photoUrl}
                      fullName={t.fullName}
                      size="lg"
                      cropCoordinates={t.cropCoordinates}
                    />
                    <div className="text-left sm:text-center min-w-0">
                      <div className="text-sm font-bold text-[#061D35] truncate">
                        {t.fullName}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate mt-0.5">
                        {t.designation}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STEP 2: 4-DIGIT PIN VERIFICATION */}
        {selectedTeacher && !portalData && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm max-w-md mx-auto space-y-5">
            <button
              type="button"
              onClick={handleResetSession}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#061D35] cursor-pointer py-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Change Teacher</span>
            </button>

            <div className="flex flex-col items-center text-center">
              <TeacherAvatar
                photoUrl={selectedTeacher.photoUrl}
                fullName={selectedTeacher.fullName}
                size="lg"
                cropCoordinates={selectedTeacher.cropCoordinates}
              />
              <h2 className="font-sans text-xl font-bold text-[#061D35] mt-3">
                {selectedTeacher.fullName}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {selectedTeacher.designation}
              </p>
            </div>

            <div className="space-y-3 text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#061D35]">
                <Lock className="w-3.5 h-3.5 text-[#D49B28]" />
                <span>Enter Your 4-Digit PIN</span>
              </div>

              <div className="flex justify-center gap-3 py-1" aria-label="4 digit PIN entry indicator">
                {[0, 1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className={`w-12 h-13 rounded-xl border-2 flex items-center justify-center text-2xl font-bold transition-colors ${
                      idx < pin.length
                        ? 'border-[#061D35] bg-[#061D35] text-[#F5B83D]'
                        : 'border-slate-200 bg-slate-50 text-slate-300'
                    }`}
                  >
                    {idx < pin.length ? '•' : ''}
                  </div>
                ))}
              </div>

              {pinError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700"
                >
                  {pinError}
                </div>
              )}

              {/* Large Touch Numeric Keypad */}
              <div className="grid grid-cols-3 gap-2.5 pt-2">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    disabled={verifyingPin}
                    onClick={() => handleKeypadDigit(digit)}
                    className="h-13 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 active:bg-[#F5B83D]/30 text-lg font-bold text-[#061D35] cursor-pointer"
                  >
                    {digit}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={verifyingPin}
                  onClick={() => setPin('')}
                  className="h-13 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  disabled={verifyingPin}
                  onClick={() => handleKeypadDigit('0')}
                  className="h-13 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 active:bg-[#F5B83D]/30 text-lg font-bold text-[#061D35] cursor-pointer"
                >
                  0
                </button>
                <button
                  type="button"
                  disabled={verifyingPin}
                  onClick={() => setPin((p) => p.slice(0, -1))}
                  className="h-13 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                  aria-label="Backspace"
                >
                  <Delete className="w-5 h-5" />
                </button>
              </div>

              <button
                type="button"
                disabled={verifyingPin || pin.length !== 4}
                onClick={() => void handleVerifyPin(pin)}
                className="w-full py-3.5 rounded-xl bg-[#061D35] hover:bg-[#082746] text-[#F5B83D] text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 min-h-[48px]"
              >
                {verifyingPin && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Unlock Attendance</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: AUTHENTICATED TEACHER ATTENDANCE & LEAVE PORTAL */}
        {portalData && (
          <div className="space-y-4">
            {/* Teacher Identity & Current Status */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <TeacherAvatar
                  photoUrl={portalData.teacher.photoUrl}
                  fullName={portalData.teacher.fullName}
                  size="lg"
                  cropCoordinates={portalData.teacher.cropCoordinates}
                />
                <div>
                  <h2 className="font-sans text-lg font-bold text-[#061D35]">
                    {portalData.teacher.fullName}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {portalData.teacher.designation}
                  </p>
                  <p className="text-xs font-semibold text-[#061D35]/80 mt-0.5">
                    {portalData.serverDatePKT} •{' '}
                    {liveClock?.timeLabel ?? portalData.serverTimePKT} PKT
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-center">
                <AttendanceStatusBadge status={portalData.today.status} />
                {portalData.today.missingDeparture && (
                  <AttendanceStatusBadge status="missing_departure" />
                )}
              </div>
            </div>

            {actionSuccess && (
              <div
                role="status"
                className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{actionSuccess}</span>
              </div>
            )}

            {actionError && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 flex items-start gap-2.5"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{actionError}</span>
              </div>
            )}

            {gpsStatusNote && (
              <div
                role="status"
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 flex items-center gap-2"
              >
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{gpsStatusNote}</span>
              </div>
            )}

            {/* Today's Attendance Actions (Arrival & Departure) */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D49B28]" />
                  <h3 className="font-sans text-base font-bold text-[#061D35]">
                    Today&apos;s Attendance
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-slate-500">
                  Arrival by {formatScheduleTime(portalData.settings.lateThresholdTime)} • Departure{' '}
                  {formatScheduleTime(portalData.settings.expectedDepartureTime)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3.5 rounded-xl bg-[#F5F8FC] border border-slate-200">
                  <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    Arrival Time
                  </div>
                  <div className="text-base sm:text-lg font-bold text-[#061D35] mt-1">
                    {portalData.today.checkInLabel || '—'}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F5F8FC] border border-slate-200">
                  <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    Departure Time
                  </div>
                  <div className="text-base sm:text-lg font-bold text-[#061D35] mt-1">
                    {portalData.today.checkOutLabel ||
                      (portalData.today.checkInAt ? 'Pending' : '—')}
                  </div>
                </div>
              </div>

              {portalData.today.status === 'on_leave' && (
                <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-xs sm:text-sm text-indigo-900 text-center font-semibold">
                  You have Approved Leave for today. Arrival and Departure actions are disabled.
                </div>
              )}

              {portalData.today.status === 'absent' && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-900 text-center font-semibold">
                  Today&apos;s attendance is marked Absent. Please contact the Administrator if correction is needed.
                </div>
              )}

              {/* Action Buttons */}
              {!portalData.today.isCompleted &&
                portalData.today.status !== 'on_leave' &&
                portalData.today.status !== 'absent' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      disabled={!canMarkArrival || submittingAction}
                      onClick={() => void handleArrival()}
                      className="w-full py-4 px-5 rounded-2xl bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] text-base font-bold shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed min-h-[54px]"
                    >
                      {submittingAction && canMarkArrival && (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      )}
                      <span>Arrival</span>
                    </button>

                    <button
                      type="button"
                      disabled={!canMarkDeparture || submittingAction}
                      onClick={() => void handleDeparture()}
                      className="w-full py-4 px-5 rounded-2xl bg-[#061D35] hover:bg-[#082746] text-[#F5B83D] text-base font-bold shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed min-h-[54px]"
                    >
                      {submittingAction && canMarkDeparture && (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      )}
                      <span>Departure</span>
                    </button>
                  </div>
                )}

              {portalData.today.isCompleted && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-1">
                  <div className="text-sm font-bold text-emerald-900">
                    Today&apos;s Attendance Recorded
                  </div>
                  <p className="text-xs text-emerald-800">
                    Arrival: {portalData.today.checkInLabel} • Departure:{' '}
                    {portalData.today.checkOutLabel}
                  </p>
                </div>
              )}
            </div>

            {/* Forgotten Check-Out Correction Requests Section */}
            {(() => {
              const eligibleRecords = portalData.recentRecords.filter(
                (rec) =>
                  Boolean(rec.checkInAt) &&
                  !rec.checkOutAt &&
                  (Boolean(rec.missingDeparture) ||
                    rec.attendanceDate < portalData.serverDatePKT)
              );
              const pendingDates = new Set(
                portalData.correctionRequests
                  .filter((c) => c.status === 'pending')
                  .map((c) => c.attendanceDate)
              );
              const selectableRecords = eligibleRecords.filter(
                (r) => !pendingDates.has(r.attendanceDate)
              );

              return (
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <FileEdit className="w-4 h-4 text-[#D49B28]" />
                      <h3 className="font-sans text-base font-bold text-[#061D35]">
                        Forgotten Check-Out Corrections
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowCorrectionForm((prev) => {
                          const next = !prev;
                          if (next && !correctionRecordId && selectableRecords[0]) {
                            setCorrectionRecordId(selectableRecords[0]._id);
                            setCorrectionDate(selectableRecords[0].attendanceDate);
                          }
                          return next;
                        });
                      }}
                      className="px-3.5 py-2 rounded-xl bg-[#061D35] hover:bg-[#082746] text-[#F5B83D] text-xs font-bold cursor-pointer min-h-[38px]"
                    >
                      {showCorrectionForm ? 'Close Form' : 'Request Correction'}
                    </button>
                  </div>

                  {selectableRecords.length > 0 && !showCorrectionForm && (
                    <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50 space-y-2">
                      <div className="text-xs font-bold text-amber-900">
                        Missing Departure Detected ({selectableRecords.length})
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectableRecords.map((rec) => (
                          <button
                            key={rec._id}
                            type="button"
                            onClick={() => {
                              setCorrectionRecordId(rec._id);
                              setCorrectionDate(rec.attendanceDate);
                              setCorrectionTime('19:00');
                              setShowCorrectionForm(true);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-bold text-[#061D35] hover:bg-amber-100 cursor-pointer"
                          >
                            {rec.attendanceDate} • Fix Check-Out
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {showCorrectionForm && (
                    <form
                      onSubmit={handleSubmitCorrection}
                      className="p-4 rounded-xl bg-[#F5F8FC] border border-slate-200 space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-[#061D35] mb-1">
                            Attendance Record / Date *
                          </label>
                          {selectableRecords.length > 0 ? (
                            <select
                              required
                              value={correctionRecordId}
                              onChange={(e) => {
                                const selected = selectableRecords.find(
                                  (r) => r._id === e.target.value
                                );
                                setCorrectionRecordId(e.target.value);
                                setCorrectionDate(selected?.attendanceDate || '');
                              }}
                              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#061D35]"
                            >
                              {selectableRecords.map((rec) => (
                                <option key={rec._id} value={rec._id}>
                                  {rec.attendanceDate} ({rec.status})
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type="date"
                              required
                              max={portalData.serverDatePKT}
                              value={correctionDate}
                              onChange={(e) => {
                                setCorrectionRecordId('');
                                setCorrectionDate(e.target.value);
                              }}
                              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#061D35]"
                            />
                          )}
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#061D35] mb-1">
                            Proposed Departure Time (PKT) *
                          </label>
                          <input
                            type="time"
                            required
                            value={correctionTime}
                            onChange={(e) => setCorrectionTime(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#061D35]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#061D35] mb-1">
                          Explanation *
                        </label>
                        <textarea
                          required
                          minLength={5}
                          maxLength={600}
                          rows={3}
                          value={correctionReason}
                          onChange={(e) => setCorrectionReason(e.target.value)}
                          placeholder="Explain why check-out was missed (minimum 5 characters)..."
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#061D35]"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submittingAction}
                        className="w-full py-3 rounded-xl bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 min-h-[46px]"
                      >
                        {submittingAction && (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        )}
                        <span>Submit Correction Request</span>
                      </button>
                    </form>
                  )}

                  {portalData.correctionRequests.length === 0 ? (
                    <p className="text-xs text-slate-500">
                      No check-out correction requests submitted yet.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {portalData.correctionRequests.map((cr) => (
                        <div
                          key={cr._id}
                          className="p-3.5 rounded-xl border border-slate-200 bg-[#F9FBFD] space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#061D35]">
                              {cr.attendanceDate} • Proposed Departure:{' '}
                              {formatScheduleTime(cr.requestedTimeLabel)}
                            </span>
                            <AttendanceStatusBadge status={cr.status} />
                          </div>
                          <p className="text-xs text-slate-700">{cr.reason}</p>
                          {cr.adminNote && (
                            <p className="text-[11px] text-slate-500">
                              Admin Note: {cr.adminNote}
                            </p>
                          )}
                          {cr.status === 'pending' && (
                            <button
                              type="button"
                              disabled={submittingAction}
                              onClick={() => void handleCancelCorrection(cr._id)}
                              className="inline-flex items-center px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-700 cursor-pointer disabled:opacity-50"
                            >
                              Cancel Request
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Leave Requests Section */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-[#D49B28]" />
                  <h3 className="font-sans text-base font-bold text-[#061D35]">
                    Leave Requests
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLeaveForm((prev) => !prev)}
                  className="px-3.5 py-2 rounded-xl bg-[#061D35] hover:bg-[#082746] text-[#F5B83D] text-xs font-bold cursor-pointer min-h-[38px]"
                >
                  {showLeaveForm ? 'Close Form' : 'Request Leave'}
                </button>
              </div>

              {showLeaveForm && (
                <form
                  onSubmit={handleSubmitLeave}
                  className="p-4 rounded-xl bg-[#F5F8FC] border border-slate-200 space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#061D35] mb-1">
                        From Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={leaveStartDate}
                        onChange={(e) => {
                          setLeaveStartDate(e.target.value);
                          if (leaveEndDate < e.target.value) {
                            setLeaveEndDate(e.target.value);
                          }
                        }}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#061D35]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#061D35] mb-1">
                        To Date *
                      </label>
                      <input
                        type="date"
                        required
                        min={leaveStartDate}
                        value={leaveEndDate}
                        onChange={(e) => setLeaveEndDate(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#061D35]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#061D35] mb-1">
                      Reason for Leave *
                    </label>
                    <textarea
                      required
                      minLength={3}
                      maxLength={600}
                      rows={3}
                      value={leaveReason}
                      onChange={(e) => setLeaveReason(e.target.value)}
                      placeholder="Enter reason for your leave request..."
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#061D35]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submittingAction}
                    className="w-full py-3 rounded-xl bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 min-h-[46px]"
                  >
                    {submittingAction && (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    )}
                    <span>Submit Leave Request</span>
                  </button>
                </form>
              )}

              {portalData.leaveRequests.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No leave requests submitted yet.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {portalData.leaveRequests.map((lv) => (
                    <div
                      key={lv._id}
                      className="p-3.5 rounded-xl border border-slate-200 bg-[#F9FBFD] space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#061D35]">
                          {lv.startDate === lv.endDate
                            ? lv.startDate
                            : `${lv.startDate} to ${lv.endDate}`}{' '}
                          ({lv.totalDays} day{lv.totalDays === 1 ? '' : 's'})
                        </span>
                        <AttendanceStatusBadge status={lv.status} />
                      </div>
                      <p className="text-xs text-slate-700">{lv.reason}</p>
                      {lv.adminNote && (
                        <p className="text-[11px] text-slate-500">
                          Admin Note: {lv.adminNote}
                        </p>
                      )}
                      {lv.status === 'pending' && (
                        <button
                          type="button"
                          disabled={submittingAction}
                          onClick={() => void handleCancelLeave(lv._id)}
                          className="inline-flex items-center px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-700 cursor-pointer disabled:opacity-50"
                        >
                          Cancel Request
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
