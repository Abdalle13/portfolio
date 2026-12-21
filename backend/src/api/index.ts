import dns from 'dns';
import mongoose from 'mongoose';
import { createApp } from '../app';

// DNS SRV resolution fallback for serverless environments
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch {
  // Ignore if restricted
}

// Cache the db connection (and in-flight handshake) across serverless invocations
let connectPromise: Promise<void> | null = null;

const connectDB = async (): Promise<boolean> => {
  if (mongoose.connection.readyState === 1) return true;

  const uri = process.env.DATABASE_URL;
  if (!uri) {
    console.error('[DB] DATABASE_URL environment variable is missing.');
    return false;
  }

  if (!connectPromise) {
    connectPromise = mongoose
      .connect(uri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 15000,
      })
      .then(() => {
        console.log('[DB] Connected to MongoDB Atlas');
      })
      .catch((err) => {
        connectPromise = null;
        console.error('[DB] MongoDB Atlas connection error in serverless handler:', err);
        throw err;
      });
  }

  try {
    await connectPromise;
    return Number(mongoose.connection.readyState) === 1;
  } catch {
    return false;
  }
};

// Build the Express app
const app = createApp();

// Vercel serverless handler — wraps every request
export default async function handler(req: any, res: any): Promise<void> {
  const ready = await connectDB();
  if (!ready) {
    res.status(503).json({
      success: false,
      message: 'Database connection is temporarily unavailable. Please try again.',
    });
    return;
  }
  return app(req, res);
}

