const fs = require('fs');
const path = require('path');
const { initFileLogger, LOG_DIR } = require('./utils/logger');

initFileLogger();

const env = require('./config/env');
const { startDatabaseLifecycle, disconnectDB } = require('./config/db');
const {
  startAttendanceScheduler,
  stopAttendanceScheduler,
} = require('./services/attendanceScheduler.service');
const app = require('./app');

const PID_FILE_PATH = path.join(LOG_DIR, 'backend.pid');

let server = null;
let isShuttingDown = false;

const writePidFile = () => {
  try {
    fs.mkdirSync(LOG_DIR, { recursive: true });
    fs.writeFileSync(PID_FILE_PATH, String(process.pid), 'utf8');
  } catch (error) {
    console.warn('Unable to write PID file:', error.message);
  }
};

const removePidFile = () => {
  try {
    if (!fs.existsSync(PID_FILE_PATH)) return;
    const content = fs.readFileSync(PID_FILE_PATH, 'utf8').trim();
    if (content === String(process.pid)) {
      fs.unlinkSync(PID_FILE_PATH);
    }
  } catch {
    // Ignore PID cleanup errors during shutdown
  }
};

const shutdown = async (signal, exitCode = 0) => {
  if (isShuttingDown) return;
  isShuttingDown = true;

  console.log(`\n${signal} received. Shutting down server gracefully...`);

  const forceExitTimer = setTimeout(() => {
    console.error('Forced shutdown after 10s timeout.');
    removePidFile();
    process.exit(exitCode || 1);
  }, 10000);
  forceExitTimer.unref();

  const closeResources = async () => {
    try {
      stopAttendanceScheduler();
      await disconnectDB();
      console.log('MongoDB connection closed.');
    } catch (closeError) {
      console.error('Error while closing MongoDB connection:', closeError.message);
    } finally {
      removePidFile();
      clearTimeout(forceExitTimer);
      process.exit(exitCode);
    }
  };

  if (server && server.listening) {
    server.close(closeResources);
  } else {
    await closeResources();
  }
};

const startServer = async () => {
  server = app.listen(env.port, () => {
    writePidFile();
    console.log(
      `SPNW backend running in ${env.nodeEnv} mode on http://localhost:${env.port} (PID ${process.pid})`
    );
    // Start managed MongoDB connection & exponential-backoff reconnection
    startDatabaseLifecycle();
    // Start Asia/Karachi midnight absence scheduler & restart catch-up
    startAttendanceScheduler();
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(
        `Port ${env.port} is already in use by another process. Exiting to avoid duplicate server instances.`
      );
    } else {
      console.error('HTTP server error:', error.message);
    }
    removePidFile();
    process.exit(1);
  });

  process.on('SIGINT', () => shutdown('SIGINT', 0));
  process.on('SIGTERM', () => shutdown('SIGTERM', 0));
  process.on('SIGBREAK', () => shutdown('SIGBREAK', 0));
  process.on('unhandledRejection', (reason) => {
    const message = reason instanceof Error ? reason.message : String(reason);
    console.error('Unhandled Promise Rejection:', message);
  });
  process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error.message);
    shutdown('uncaughtException', 1);
  });
};

startServer();
