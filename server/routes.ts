import type { Express } from "express";
import type { Server } from "http";
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { connectDB } from './db';
import { errorHandler } from './middleware/error';
import { authRouter } from './routes/authRoutes';
import { userRouter } from './routes/userRoutes';
import { clientRouter } from './routes/clientRoutes';
import { agencyRouter } from './routes/agencyRoutes';
import { subscriptionRouter } from './routes/subscriptionRoutes';
import { logger } from './utils/logger';
import { User } from './models/User';
import { Agency } from './models/Agency';
import { Client } from './models/Client';

async function seedDatabase() {
  try {
    const agencyCount = await Agency.countDocuments();
    if (agencyCount === 0) {
      logger.info('Seeding initial data...');
      const agency = await Agency.create({
        name: 'Demo Agency',
        plan: 'Pro'
      });
      
      await User.create({
        email: 'admin@demo.com',
        password: 'password123',
        role: 'Owner',
        agencyId: agency._id
      });
      
      await Client.create({
        name: 'Acme Corp',
        email: 'contact@acmecorp.com',
        agencyId: agency._id
      });
      
      await Client.create({
        name: 'Globex Inc',
        email: 'info@globex.com',
        agencyId: agency._id
      });
      logger.info('Seeding complete.');
    }
  } catch (err) {
    logger.error('Error seeding database', err);
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Connect to MongoDB
  try {
    await connectDB();
    await seedDatabase();
  } catch (e) {
    logger.error('Failed to connect to DB', e);
  }

  // Security Middleware
  app.use(helmet());
  app.use(cors());
  
  // Rate limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { message: 'Too many requests from this IP, please try again later' }
  });
  app.use('/api', limiter);

  // Register Routes
  app.use('/api/auth', authRouter);
  app.use('/api/users', userRouter);
  app.use('/api/clients', clientRouter);
  app.use('/api/agencies', agencyRouter);
  app.use('/api/subscriptions', subscriptionRouter);

  // Centralized Error Handler
  app.use(errorHandler);

  return httpServer;
}
