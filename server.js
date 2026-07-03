const http = require('http');
const app = require('./src/app');
const env = require('./src/config/env');
const { connectDB } = require('./src/config/db');

const server = http.createServer(app);

// Socket.io server will be attached here in the real-time chat milestone:
// const { initSocket } = require('./src/sockets');
// initSocket(server);

const start = async () => {
  await connectDB();

  server.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`[server] Rent & Flatmate Finder API running on port ${env.port} (${env.nodeEnv})`);
  });
};

start();

process.on('unhandledRejection', (err) => {
  // eslint-disable-next-line no-console
  console.error('[fatal] Unhandled Rejection:', err);
  server.close(() => process.exit(1));
});

process.on('SIGTERM', () => {
  // eslint-disable-next-line no-console
  console.log('[server] SIGTERM received, shutting down gracefully');
  server.close(() => process.exit(0));
});

module.exports = server;
