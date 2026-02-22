import { Router } from 'express';
import { Subscription } from '../models/Subscription';
import { protect } from '../middleware/auth';

export const subscriptionRouter = Router();

subscriptionRouter.use(protect);

subscriptionRouter.get('/current', async (req, res, next) => {
  try {
    const sub = await Subscription.findOne({ agencyId: req.user.agencyId, status: 'Active' });
    if (!sub) {
      return res.status(404).json({ message: 'Active subscription not found' });
    }
    res.json(sub.toJSON());
  } catch (error) {
    next(error);
  }
});
