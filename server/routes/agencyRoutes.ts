import { Router } from 'express';
import { Agency } from '../models/Agency';
import { protect } from '../middleware/auth';

export const agencyRouter = Router();

agencyRouter.use(protect);

agencyRouter.get('/current', async (req, res, next) => {
  try {
    const agency = await Agency.findById(req.user.agencyId);
    if (!agency) {
      return res.status(404).json({ message: 'Agency not found' });
    }
    res.json(agency.toJSON());
  } catch (error) {
    next(error);
  }
});
