const { execFileSync } = require('child_process');
const dns = require('dns');
const net = require('net');
const mongoose = require('mongoose');
const env = require('./env');

const DB_STATE_MAP = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

const RECONNECT_BASE_DELAY_MS = 2000;
const RECONNECT_MAX_DELAY_MS = 60000;
const RECONNECT_BACKOFF_FACTOR = 2;
const RECONNECT_MAX_JITTER_MS = 1000;

let listenersRegistered = false;
let usingAutoOsDns = false;
let activeConnectPromise = null;
let reconnectTimer = null;
let autoReconnectEnabled = false;
let isShuttingDown = false;
let reconnectAttempts = 0;
let nextRetryAt = null;
let lastLoggedHintKey = null;

const sanitizeMongoMessage = (message = '') =>
  String(message).replace(
    /mongodb(?:\+srv)?:\/\/([^:@\s]+):([^@\s]+)@/gi,
    'mongodb://$1:***REDACTED***@'
  );

const isLoopbackIp = (ip) => ip === '127.0.0.1' || ip === '::1';

const clearReconnectTimer = () => {
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
  nextRetryAt = null;
};

/**
 * Reads active Windows OS IPv4 DNS server addresses via `netsh` without using
 * hardcoded external third-party DNS resolvers.
 */
const readWindowsOsDnsServers = () => {
  if (process.platform !== 'win32') {
    return [];
  }

  try {
    const output = execFileSync(
      'netsh',
      ['interface', 'ipv4', 'show', 'dnsservers'],
      { encoding: 'utf8', timeout: 2500, windowsHide: true }
    );

    const ips = [];
    const seen = new Set();
    const matches = output.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g) || [];
    for (const ip of matches) {
      if (net.isIPv4(ip) && !isLoopbackIp(ip) && !seen.has(ip)) {
        seen.add(ip);
        ips.push(ip);
      }
    }
    return ips;
  } catch {
    return [];
  }
};

const arraysEqual = (a, b) =>
  a.length === b.length && a.every((item, index) => item === b[index]);

const configureDnsForSrvIfNeeded = (uri) => {
  if (!uri.startsWith('mongodb+srv://')) {
    return;
  }

  if (env.mongodbDnsServers.length > 0) {
    if (!arraysEqual(dns.getServers(), env.mongodbDnsServers)) {
      dns.setServers(env.mongodbDnsServers);
      console.log(
        `Using configured MONGODB_DNS_SERVERS (${env.mongodbDnsServers.length} resolver(s)) for SRV lookup.`
      );
    }
    usingAutoOsDns = false;
    return;
  }

  const currentServers = dns.getServers();
  const hasOnlyLoopback =
    currentServers.length === 0 || currentServers.every(isLoopbackIp);

  if ((hasOnlyLoopback || usingAutoOsDns) && process.platform === 'win32') {
    const osDnsServers = readWindowsOsDnsServers();
    if (osDnsServers.length > 0) {
      if (!arraysEqual(currentServers, osDnsServers)) {
        dns.setServers(osDnsServers);
        console.log(
          `Applied Windows OS IPv4 DNS server(s) for SRV lookup: ${osDnsServers.join(', ')}`
        );
      }
      usingAutoOsDns = true;
    } else if (hasOnlyLoopback) {
      console.warn(
        'Node DNS resolver is set to loopback (127.0.0.1) and no active Windows IPv4 DNS server was detected. Will retry when network/DNS becomes available or configure MONGODB_DNS_SERVERS in backend/.env.'
      );
    }
  }
};

const validateMongoUri = (uri, expectedDbName) => {
  if (!uri) {
    throw new Error('MONGODB_URI is not defined. Set it in backend/.env.');
  }

  if (!uri.startsWith('mongodb+srv://') && !uri.startsWith('mongodb://')) {
    throw new Error('MONGODB_URI must start with "mongodb+srv://" or "mongodb://".');
  }

  if (
    /<[^>]+>/.test(uri) ||
    /YOUR_USERNAME|YOUR_PASSWORD|YOUR_CLUSTER_HOST|YOUR_APP_NAME/i.test(uri)
  ) {
    throw new Error(
      'MONGODB_URI still contains template or example placeholders. Update backend/.env with your real MongoDB Atlas URI.'
    );
  }

  const afterScheme = uri.replace(/^mongodb(?:\+srv)?:\/\//, '');
  const atIdx = afterScheme.lastIndexOf('@');
  if (atIdx === -1) {
    throw new Error('MONGODB_URI must include database credentials before "@".');
  }

  const hostAndPath = afterScheme.slice(atIdx + 1);
  const slashIdx = hostAndPath.indexOf('/');
  const queryIdx = hostAndPath.indexOf('?');

  let dbPath = '';
  if (slashIdx !== -1) {
    dbPath =
      queryIdx !== -1 && queryIdx > slashIdx
        ? hostAndPath.slice(slashIdx + 1, queryIdx).trim()
        : hostAndPath.slice(slashIdx + 1).trim();
  }

  if (dbPath && expectedDbName && dbPath !== expectedDbName) {
    throw new Error(
      `MONGODB_URI targets database "${dbPath}", expected "${expectedDbName}".`
    );
  }
};

const logDiagnosticHintIfNeeded = (cleanMessage) => {
  if (/tlsv1 alert internal error|SSL alert number 80/i.test(cleanMessage)) {
    if (lastLoggedHintKey !== 'tls_alert_80') {
      lastLoggedHintKey = 'tls_alert_80';
      console.error(
        'Atlas TLS handshake rejected (SSL alert 80). Verify that this machine\'s current public IP is authorized in MongoDB Atlas Network Access and that the Atlas cluster is active (not paused).'
      );
    }
    return;
  }

  if (/querySrv\s+(ECONNREFUSED|EBADNAME|ETIMEOUT|ENOTFOUND)/i.test(cleanMessage)) {
    if (lastLoggedHintKey !== 'srv_dns') {
      lastLoggedHintKey = 'srv_dns';
      console.error(
        'MongoDB SRV DNS lookup failed. Check internet/DNS connectivity or configure MONGODB_DNS_SERVERS in backend/.env.'
      );
    }
    return;
  }

  if (/Authentication failed|bad auth/i.test(cleanMessage)) {
    if (lastLoggedHintKey !== 'auth_failed') {
      lastLoggedHintKey = 'auth_failed';
      console.error(
        'MongoDB authentication failed. Verify username, password encoding, and database permissions in backend/.env.'
      );
    }
  }
};

const computeReconnectDelayMs = (attempt) => {
  const exponential = Math.min(
    RECONNECT_BASE_DELAY_MS * Math.pow(RECONNECT_BACKOFF_FACTOR, Math.max(0, attempt - 1)),
    RECONNECT_MAX_DELAY_MS
  );
  const jitter = Math.floor(Math.random() * RECONNECT_MAX_JITTER_MS);
  return Math.min(exponential + jitter, RECONNECT_MAX_DELAY_MS);
};

const scheduleReconnect = (reason = 'disconnected') => {
  if (!autoReconnectEnabled || isShuttingDown) {
    return;
  }
  if (isDatabaseConnected() || activeConnectPromise || reconnectTimer) {
    return;
  }

  reconnectAttempts += 1;
  const delayMs = computeReconnectDelayMs(reconnectAttempts);
  nextRetryAt = new Date(Date.now() + delayMs).toISOString();

  console.warn(
    `MongoDB reconnect scheduled (attempt #${reconnectAttempts}) in ${delayMs}ms (${reason}).`
  );

  reconnectTimer = setTimeout(async () => {
    reconnectTimer = null;
    nextRetryAt = null;

    if (!autoReconnectEnabled || isShuttingDown || isDatabaseConnected()) {
      return;
    }

    console.log(`MongoDB event: reconnecting (attempt #${reconnectAttempts})...`);
    try {
      await connectDB();
    } catch (error) {
      const cleanMessage = sanitizeMongoMessage(error.message);
      console.error(
        `MongoDB reconnect attempt #${reconnectAttempts} failed: ${cleanMessage}`
      );
      logDiagnosticHintIfNeeded(cleanMessage);
      scheduleReconnect('reconnect attempt failed');
    }
  }, delayMs);

  if (typeof reconnectTimer.unref === 'function') {
    reconnectTimer.unref();
  }
};

const registerConnectionListeners = () => {
  if (listenersRegistered) return;
  listenersRegistered = true;

  mongoose.connection.on('connecting', () => {
    console.log('MongoDB event: connecting...');
  });

  mongoose.connection.on('connected', () => {
    reconnectAttempts = 0;
    lastLoggedHintKey = null;
    clearReconnectTimer();
    console.log(
      `MongoDB event: connected (database: ${mongoose.connection.name || env.mongodbDbName})`
    );
  });

  mongoose.connection.on('reconnected', () => {
    reconnectAttempts = 0;
    lastLoggedHintKey = null;
    clearReconnectTimer();
    console.log(
      `MongoDB event: reconnected (database: ${mongoose.connection.name || env.mongodbDbName})`
    );
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB event: disconnected');
    if (autoReconnectEnabled && !isShuttingDown && !activeConnectPromise) {
      scheduleReconnect('connection disconnected');
    }
  });

  mongoose.connection.on('error', (err) => {
    const cleanMessage = sanitizeMongoMessage(err.message);
    console.error('MongoDB connection error:', cleanMessage);
    logDiagnosticHintIfNeeded(cleanMessage);
    if (
      autoReconnectEnabled &&
      !isShuttingDown &&
      !activeConnectPromise &&
      mongoose.connection.readyState === 0
    ) {
      scheduleReconnect('connection error');
    }
  });
};

const isDatabaseConnected = () =>
  mongoose.connection.readyState === 1 &&
  (!mongoose.connection.name || mongoose.connection.name === env.mongodbDbName);

const getDatabaseStatus = () => ({
  status: DB_STATE_MAP[mongoose.connection.readyState] || 'unknown',
  ready: isDatabaseConnected(),
  name: isDatabaseConnected() ? mongoose.connection.name || env.mongodbDbName : null,
  reconnecting: Boolean(reconnectTimer || (autoReconnectEnabled && mongoose.connection.readyState === 2)),
  reconnectAttempts,
  ...(nextRetryAt ? { nextRetryAt } : {}),
});

const connectDB = async () => {
  if (isDatabaseConnected()) {
    return mongoose.connection;
  }

  if (activeConnectPromise) {
    return activeConnectPromise;
  }

  isShuttingDown = false;
  validateMongoUri(env.mongodbUri, env.mongodbDbName);
  configureDnsForSrvIfNeeded(env.mongodbUri);

  // Fail fast when disconnected instead of buffering queries for 10 seconds
  mongoose.set('strictQuery', true);
  mongoose.set('bufferCommands', false);
  registerConnectionListeners();

  activeConnectPromise = (async () => {
    try {
      if (mongoose.connection.readyState === 3) {
        await mongoose.connection.close(false).catch(() => {});
      }

      const conn = await mongoose.connect(env.mongodbUri, {
        dbName: env.mongodbDbName,
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
        socketTimeoutMS: 45000,
        heartbeatFrequencyMS: 10000,
        maxPoolSize: 10,
        minPoolSize: 1,
      });

      const connectedDbName = conn.connection.name;
      if (connectedDbName !== env.mongodbDbName) {
        await mongoose.connection.close(false);
        throw new Error(
          `Connected to unexpected database "${connectedDbName}" instead of "${env.mongodbDbName}".`
        );
      }

      reconnectAttempts = 0;
      lastLoggedHintKey = null;
      clearReconnectTimer();
      console.log(`MongoDB Atlas connected to database "${connectedDbName}".`);
      return conn;
    } catch (error) {
      const cleanMessage = sanitizeMongoMessage(error.message);
      if (/querySrv\s+(ECONNREFUSED|EBADNAME|ETIMEOUT|ENOTFOUND)/i.test(cleanMessage)) {
        throw new Error(
          `${cleanMessage}. Check Windows DNS resolution or configure MONGODB_DNS_SERVERS in backend/.env.`
        );
      }
      throw new Error(cleanMessage);
    } finally {
      activeConnectPromise = null;
    }
  })();

  return activeConnectPromise;
};

/**
 * Starts the managed database connection lifecycle for long-running server
 * processes: attempts initial connection and automatically retries with
 * exponential backoff if startup fails or the connection later drops.
 */
const startDatabaseLifecycle = async () => {
  isShuttingDown = false;
  autoReconnectEnabled = true;

  try {
    return await connectDB();
  } catch (error) {
    const cleanMessage = sanitizeMongoMessage(error.message);
    console.error('MongoDB connection failed during startup:', cleanMessage);
    logDiagnosticHintIfNeeded(cleanMessage);
    console.error(
      'Database-dependent API endpoints will return HTTP 503 until MongoDB connects.'
    );
    scheduleReconnect('initial connection failed');
    return null;
  }
};

const disconnectDB = async () => {
  isShuttingDown = true;
  autoReconnectEnabled = false;
  clearReconnectTimer();

  if (activeConnectPromise) {
    await activeConnectPromise.catch(() => {});
  }

  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close(false);
  }
};

module.exports = connectDB;
module.exports.connectDB = connectDB;
module.exports.startDatabaseLifecycle = startDatabaseLifecycle;
module.exports.disconnectDB = disconnectDB;
module.exports.isDatabaseConnected = isDatabaseConnected;
module.exports.getDatabaseStatus = getDatabaseStatus;
module.exports.validateMongoUri = validateMongoUri;
module.exports.sanitizeMongoMessage = sanitizeMongoMessage;
