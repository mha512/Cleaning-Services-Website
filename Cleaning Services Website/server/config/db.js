const mongoose = require('mongoose');

/**
 * Connect to MongoDB using the configured MONGODB_URI.
 * Gracefully logs a warning if MONGODB_URI is not set so the API
 * can still boot in development and report clear status on /api/health.
 */
const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('⚠️  MONGODB_URI not set in environment. Running without database persistence.');
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    return false;
  }
};

module.exports = connectDB;
