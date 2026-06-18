import 'dotenv/config';
import app from './src/app.js';
const PORT = Number(process.env.PORT) || 8000;

const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const shutdown = (signal, code = 0) => {
  console.log(`${signal} received. Shutting down...`);

  server.close(() => {
    console.log('HTTP server closed');
    process.exit(code);
  });

  // Force shutdown if connections hang
  setTimeout(() => {
    console.log('❌ Forced shutdown');
    process.exit(1);
  }, 10000);
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

process.on('uncaughtException', (error) => {
  console.log('uncaughtException', error);
  shutdown('uncaughtException', 1);
});

process.on('unhandledRejection', (reason) => {
  console.log('unhandledRejection', reason);
  shutdown('unhandledRejection', 1);
});
