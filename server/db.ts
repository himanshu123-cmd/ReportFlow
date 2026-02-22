import mongoose from 'mongoose';
import { logger } from './utils/logger';

export async function connectDB() {
  if (!process.env.MONGODB_URI) {
    logger.error('MONGODB_URI must be set.');
    // In dev mode or without URI, we'll try to connect or throw.
    throw new Error('MONGODB_URI must be set. Did you forget to provide it?');
  }

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    logger.info(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    logger.error(`Error connecting to MongoDB: ${(error as Error).message}`);
    process.exit(1);
  }
}
