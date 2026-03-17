const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const path = require('path');

dotenv.config();

const app = express();

// ========== MIDDLEWARE ==========
app.use(express.json());

// Proper CORS — allow frontend origin explicitly
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5174';
app.use(
  cors({
    origin: [FRONTEND_URL, 'http://localhost:5174', 'http://127.0.0.1:5174'],
    credentials: true,
  })
);
app.use(cookieParser());

// Request logging
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${ms}ms)`);
  });
  next();
});

// Serve static files from the public directory
app.use('/public', express.static(path.join(__dirname, 'public')));

// ========== ROUTES ==========
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const doctorRoutes = require('./routes/doctors');
app.use('/api/doctors', doctorRoutes);

const articleRoutes = require('./routes/articles');
app.use('/api/articles', articleRoutes);

const medicineRoutes = require('./routes/medicines');
app.use('/api/medicines', medicineRoutes);

const reminderRoutes = require('./routes/reminders');
app.use('/api/reminders', reminderRoutes);

const insightRoutes = require('./routes/insights');
app.use('/api/insights', insightRoutes);

// ========== HEALTH CHECK ==========
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Backend API',
    uptime: Math.floor(process.uptime()),
    memory: Math.round(process.memoryUsage().rss / 1024 / 1024) + ' MB',
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

// ========== GLOBAL ERROR HANDLER ==========
app.use((err, req, res, next) => {
  console.error('💥 Unhandled route error:', err.message);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

// ========== SERVER STARTUP ==========
const PORT = process.env.PORT || 5000;
const { MongoMemoryServer } = require('mongodb-memory-server');

let server; // keep reference for graceful shutdown

const startServer = async () => {
  try {
    let mongoUri = process.env.MONGO_URI;

    if (!mongoUri || mongoUri.includes('127.0.0.1')) {
      console.log('🧪 Starting In-Memory MongoDB for local development...');
      const mongoServer = await MongoMemoryServer.create();
      mongoUri = mongoServer.getUri();
    }

    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB Connected');

    server = app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error('❌ Server startup failed:', err);
    process.exit(1);
  }
};

// ========== GRACEFUL SHUTDOWN ==========
const shutdown = (signal) => {
  console.log(`\n⏹️  Received ${signal}. Shutting down gracefully...`);
  if (server) {
    server.close(() => {
      mongoose.connection.close(false).then(() => {
        console.log('👋 Server closed. Goodbye!');
        process.exit(0);
      });
    });
  } else {
    process.exit(0);
  }
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

// ========== CRASH PROTECTION ==========
process.on('uncaughtException', (err) => {
  console.error('💥 Uncaught Exception:', err);
  // Keep running — nodemon will restart if it truly crashes
});

process.on('unhandledRejection', (reason) => {
  console.error('💥 Unhandled Promise Rejection:', reason);
});

startServer();
