import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { Agency } from '../models/Agency';
import { api } from '@shared/routes';
import { z } from 'zod';
import { protect } from '../middleware/auth';

export const authRouter = Router();

const generateToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret_do_not_use_in_prod', {
    expiresIn: '30d',
  });
};

authRouter.post('/register', async (req, res, next) => {
  try {
    const input = api.auth.register.input.parse(req.body);
    
    const userExists = await User.findOne({ email: input.email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const agency = await Agency.create({ name: input.agencyName });
    const user = await User.create({
      email: input.email,
      password: input.password,
      role: 'Owner',
      agencyId: agency._id
    });

    res.status(201).json({
      token: generateToken(user.id),
      user: user.toJSON(),
      agency: agency.toJSON()
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: error.errors[0].message, field: error.errors[0].path.join('.') });
    }
    next(error);
  }
});

authRouter.post('/login', async (req, res, next) => {
  try {
    const input = api.auth.login.input.parse(req.body);
    
    const user = await User.findOne({ email: input.email }).select('+password');
    if (user && (await user.matchPassword(input.password))) {
      res.json({
        token: generateToken(user.id),
        user: user.toJSON()
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: error.errors[0].message, field: error.errors[0].path.join('.') });
    }
    next(error);
  }
});

authRouter.get('/me', protect, async (req, res, next) => {
  try {
    res.json(req.user.toJSON());
  } catch (error) {
    next(error);
  }
});
