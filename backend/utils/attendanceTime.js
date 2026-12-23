const TIMEZONE = 'Asia/Karachi'; // Pakistan Standard Time (PKT) is UTC+05:00, no DST

const dateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const dateTimePartsFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

const displayTimeFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: TIMEZONE,
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
});

const getKarachiDateString = (date = new Date()) => dateFormatter.format(date);

const getKarachiTimeParts = (date = new Date()) => {
  const parts = dateTimePartsFormatter.formatToParts(date);
  const map = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      map[part.type] = part.value;
    }
  }
  const hour = Number(map.hour) === 24 ? 0 : Number(map.hour);
  const minute = Number(map.minute);
  const second = Number(map.second);
  return {
    dateStr: `${map.year}-${map.month}-${map.day}`,
    hour,
    minute,
    second,
    totalMinutes: hour * 60 + minute,
    timeLabel: displayTimeFormatter.format(date),
  };
};

const parseTimeToMinutes = (hhmm, fallbackMinutes) => {
  if (!hhmm || !/^\d{2}:\d{2}$/.test(hhmm)) return fallbackMinutes;
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

const isLateCheckIn = (date = new Date(), lateThresholdTime = '16:00') => {
  const { totalMinutes } = getKarachiTimeParts(date);
  const cutoffMinutes = parseTimeToMinutes(lateThresholdTime, 16 * 60);
  return totalMinutes > cutoffMinutes;
};

const isEarlyDeparture = (date = new Date(), expectedDepartureTime = '19:00') => {
  const { totalMinutes } = getKarachiTimeParts(date);
  const departureMinutes = parseTimeToMinutes(expectedDepartureTime, 19 * 60);
  return totalMinutes < departureMinutes;
};

const isBeforeMidnightCutoff = (attendanceDate, now = new Date()) => {
  const todayPkt = getKarachiDateString(now);
  return attendanceDate === todayPkt;
};

const buildKarachiDateTime = (dateStr, hhmm) => {
  // Pakistan Standard Time is fixed at UTC+05:00 (no DST)
  const iso = `${dateStr}T${hhmm}:00+05:00`;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed;
};

const expandDateRange = (startDate, endDate, maxDays = 60) => {
  const start = new Date(`${startDate}T00:00:00+05:00`);
  const end = new Date(`${endDate}T00:00:00+05:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
    return [];
  }
  const dates = [];
  const cursor = new Date(start.getTime());
  while (cursor <= end && dates.length <= maxDays) {
    dates.push(getKarachiDateString(cursor));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return dates;
};

const getMonthDateBounds = (monthStr) => {
  const match = String(monthStr || '').match(/^(\d{4})-(\d{2})$/);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) return null;
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const mm = String(month).padStart(2, '0');
  return {
    monthStr: `${year}-${mm}`,
    startDate: `${year}-${mm}-01`,
    endDate: `${year}-${mm}-${String(daysInMonth).padStart(2, '0')}`,
    daysInMonth,
  };
};

const formatTimePKT = (dateInput) => {
  if (!dateInput) return '';
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return '';
  return displayTimeFormatter.format(d);
};

const addDaysDateString = (dateStr, deltaDays) => {
  const match = String(dateStr || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const dt = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  return dt.toISOString().slice(0, 10);
};

const getMsUntilNextKarachiMidnight = (now = new Date(), bufferMs = 5000) => {
  const { hour, minute, second } = getKarachiTimeParts(now);
  const elapsedTodayMs = (hour * 3600 + minute * 60 + second) * 1000 + (now.getTime() % 1000);
  const oneDayMs = 24 * 60 * 60 * 1000;
  return Math.max(1000, oneDayMs - elapsedTodayMs + bufferMs);
};

module.exports = {
  TIMEZONE,
  getKarachiDateString,
  getKarachiTimeParts,
  parseTimeToMinutes,
  isLateCheckIn,
  isEarlyDeparture,
  isBeforeMidnightCutoff,
  buildKarachiDateTime,
  expandDateRange,
  getMonthDateBounds,
  formatTimePKT,
  addDaysDateString,
  getMsUntilNextKarachiMidnight,
};
