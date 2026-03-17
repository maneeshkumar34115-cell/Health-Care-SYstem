const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');

const path = require('path');

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors({ origin: true, credentials: true }));
app.use(cookieParser());

// Serve static files from the public directory
app.use('/public', express.static(path.join(__dirname, 'public')));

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

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Backend API' });
});

const PORT = process.env.PORT || 5000;

const { MongoMemoryServer } = require('mongodb-memory-server');

const startServer = async () => {
  try {
    let mongoUri = process.env.MONGO_URI;
    
    if (!mongoUri || mongoUri.includes('127.0.0.1')) {
      console.log('Starting In-Memory MongoDB for local development...');
      const mongoServer = await MongoMemoryServer.create();
      mongoUri = mongoServer.getUri();
    }

    await mongoose.connect(mongoUri);
    console.log('MongoDB Connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error(err);
  }
};

startServer();
