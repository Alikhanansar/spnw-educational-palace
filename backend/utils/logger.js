const fs = require('fs');
const path = require('path');

const LOG_DIR = path.resolve(__dirname, '..', 'logs');
const APP_LOG_PATH = path.join(LOG_DIR, 'backend.log');
const ERROR_LOG_PATH = path.join(LOG_DIR, 'backend-error.log');
const MAX_LOG_BYTES = 5 * 1024 * 1024; // 5 MB per log file

const ANSI_ESCAPE_REGEX = /\u001b\[[0-9;]*m/g;
const MONGO_CRED_REGEX = /mongodb(?:\+srv)?:\/\/([^:@\s]+):([^@\s]+)@/gi;

let installed = false;

const sanitizeLogText = (value) =>
  String(value)
    .replace(ANSI_ESCAPE_REGEX, '')
    .replace(MONGO_CRED_REGEX, 'mongodb://$1:***REDACTED***@');

const rotateIfNeeded = (filePath) => {
  try {
    if (!fs.existsSync(filePath)) return;
    const stats = fs.statSync(filePath);
    if (stats.size >= MAX_LOG_BYTES) {
      const backupPath = `${filePath}.1`;
      if (fs.existsSync(backupPath)) {
        fs.unlinkSync(backupPath);
      }
      fs.renameSync(filePath, backupPath);
    }
  } catch {
    // Ignore rotation errors so logging never crashes the server
  }
};

const appendLogLine = (filePath, chunk) => {
  try {
    fs.mkdirSync(LOG_DIR, { recursive: true });
    rotateIfNeeded(filePath);
    const cleaned = sanitizeLogText(chunk);
    const lines = cleaned.split(/\r?\n/);
    const timestamp = new Date().toISOString();
    const formatted = lines
      .map((line, index) => {
        if (index === lines.length - 1 && line === '') return '';
        return `[${timestamp}] ${line}\n`;
      })
      .join('');

    if (formatted) {
      fs.appendFileSync(filePath, formatted, 'utf8');
    }
  } catch {
    // Do not throw from logger hooks
  }
};

/**
 * Tees stdout and stderr to rotating log files under backend/logs/ while
 * preserving normal terminal output and redacting MongoDB credentials.
 */
const initFileLogger = () => {
  if (installed) return;
  installed = true;

  try {
    fs.mkdirSync(LOG_DIR, { recursive: true });
  } catch {
    return;
  }

  const originalStdoutWrite = process.stdout.write.bind(process.stdout);
  const originalStderrWrite = process.stderr.write.bind(process.stderr);

  process.stdout.write = (chunk, encoding, callback) => {
    const text = Buffer.isBuffer(chunk) ? chunk.toString('utf8') : String(chunk);
    appendLogLine(APP_LOG_PATH, text);
    return originalStdoutWrite(chunk, encoding, callback);
  };

  process.stderr.write = (chunk, encoding, callback) => {
    const text = Buffer.isBuffer(chunk) ? chunk.toString('utf8') : String(chunk);
    appendLogLine(APP_LOG_PATH, text);
    appendLogLine(ERROR_LOG_PATH, text);
    return originalStderrWrite(chunk, encoding, callback);
  };
};

module.exports = {
  LOG_DIR,
  APP_LOG_PATH,
  ERROR_LOG_PATH,
  initFileLogger,
  sanitizeLogText,
};
