import mongoose from 'mongoose';

// Optional detailed debug logs (queries etc.) when MONGOOSE_DEBUG=true
if (process.env.MONGOOSE_DEBUG === 'true') {
  mongoose.set('debug', true);
}

function maskUri(uri = '') {
  try {
    // Hide credentials but keep host/db for diagnostics
    return uri.replace(/:\/\/([^:@]+):([^@]+)@/,'://****:****@');
  } catch {
    return '<unavailable>';
  }
}

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    const err = new Error('MONGO_URI is not set');
    console.error('MongoDB configuration error:', err.message);
    throw err;
  }

  // Connection event logs
  mongoose.connection.on('connected', () => console.log('✅ Mongo connected:', mongoose.connection.host));
  mongoose.connection.on('error', (err) => console.error('❌ Mongo connection error:', err));
  mongoose.connection.on('disconnected', () => console.warn('⚠️ Mongo disconnected'));

  const opts = {
    serverSelectionTimeoutMS: 15000,
    connectTimeoutMS: 15000,
    socketTimeoutMS: 30000,
    retryWrites: true,
  };

  console.log('Attempting MongoDB connection to', maskUri(uri));
  try {
    const conn = await mongoose.connect(uri, opts);
    const admin = mongoose.connection.db.admin();
    await admin.ping();
    console.log('✅ Mongo ping ok');
    return conn;
  } catch (error) {
    // Do NOT exit here; let the caller decide. Provide detailed diagnostics.
    console.error('❌ MongoDB connection failed:', error?.message || error);
    if (error && error?.reason) console.error('Reason:', error.reason);
    if (error && error?.stack) console.error(error.stack);
    throw error;
  }
};

export default connectDB;
