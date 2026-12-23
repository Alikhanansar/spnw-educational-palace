const EARTH_RADIUS_METERS = 6371000;

const toRadians = (deg) => (deg * Math.PI) / 180;

const calculateDistanceMeters = (lat1, lng1, lat2, lng2) => {
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(EARTH_RADIUS_METERS * c);
};

const verifyCampusLocation = ({ lat, lng, accuracy, settings }) => {
  if (
    settings?.campusLatitude === null ||
    settings?.campusLatitude === undefined ||
    settings?.campusLongitude === null ||
    settings?.campusLongitude === undefined
  ) {
    return {
      ok: false,
      code: 'GPS_NOT_CONFIGURED',
      distanceMeters: null,
      accuracyMeters: accuracy ?? null,
      message:
        'Campus GPS coordinates have not been configured by the Administrator yet. Please ask an Admin to set the verified SPNW Educational Palace coordinates in Attendance Settings.',
    };
  }

  const maxAccuracy = Number(settings.maxGpsAccuracyMeters) || 75;
  if (typeof accuracy === 'number' && Number.isFinite(accuracy) && accuracy > maxAccuracy) {
    return {
      ok: false,
      code: 'GPS_ACCURACY_TOO_LOW',
      distanceMeters: null,
      accuracyMeters: Math.round(accuracy),
      message: `Your GPS accuracy is currently ±${Math.round(
        accuracy
      )}m, which exceeds the allowed ±${maxAccuracy}m limit. Step near an open area or window, wait a few seconds, and try again.`,
    };
  }

  const distanceMeters = calculateDistanceMeters(
    lat,
    lng,
    settings.campusLatitude,
    settings.campusLongitude
  );
  const allowedRadius = Number(settings.allowedRadiusMeters) || 150;

  if (distanceMeters > allowedRadius) {
    return {
      ok: false,
      code: 'OUTSIDE_RADIUS',
      distanceMeters,
      accuracyMeters: typeof accuracy === 'number' ? Math.round(accuracy) : null,
      message: `You appear to be ${distanceMeters}m away from SPNW Educational Palace. Attendance is only permitted within ${allowedRadius}m of the campus.`,
    };
  }

  return {
    ok: true,
    code: 'VERIFIED',
    distanceMeters,
    accuracyMeters: typeof accuracy === 'number' ? Math.round(accuracy) : null,
    message: `Campus location verified (${distanceMeters}m from SPNW Educational Palace).`,
  };
};

module.exports = {
  calculateDistanceMeters,
  verifyCampusLocation,
};
