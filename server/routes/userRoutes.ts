import { Router } from 'express';
import { User } from '../models/User';
import { protect } from '../middleware/auth';
import { authorize } from '../middleware/role';
import { api } from '@shared/routes';
import { z } from 'zod';

export const userRouter = Router();

userRouter.use(protect);

userRouter.get('/', authorize('Owner', 'Manager'), async (req, res, next) => {
  try {
    const users = await User.find({ agencyId: req.user.agencyId });
    res.json(users.map(u => u.toJSON()));
  } catch (error) {
    next(error);
  }
});

userRouter.post('/', authorize('Owner', 'Manager'), async (req, res, next) => {
  try {
    const input = api.users.create.input.parse(req.body);
    
    const userExists = await User.findOne({ email: input.email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      ...input,
      agencyId: req.user.agencyId
    });

    res.status(201).json(user.toJSON());
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: error.errors[0].message, field: error.errors[0].path.join('.') });
    }
    next(error);
  }
});
