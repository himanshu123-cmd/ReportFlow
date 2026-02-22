import { Router } from 'express';
import { Client } from '../models/Client';
import { protect } from '../middleware/auth';
import { authorize } from '../middleware/role';
import { api } from '@shared/routes';
import { z } from 'zod';

export const clientRouter = Router();

clientRouter.use(protect);

clientRouter.get('/', async (req, res, next) => {
  try {
    const clients = await Client.find({ agencyId: req.user.agencyId });
    res.json(clients.map(c => c.toJSON()));
  } catch (error) {
    next(error);
  }
});

clientRouter.post('/', authorize('Owner', 'Manager'), async (req, res, next) => {
  try {
    const input = api.clients.create.input.parse(req.body);
    const client = await Client.create({
      ...input,
      agencyId: req.user.agencyId
    });
    res.status(201).json(client.toJSON());
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: error.errors[0].message, field: error.errors[0].path.join('.') });
    }
    next(error);
  }
});

clientRouter.put('/:id', authorize('Owner', 'Manager'), async (req, res, next) => {
  try {
    const input = api.clients.update.input.parse(req.body);
    const client = await Client.findOneAndUpdate(
      { _id: req.params.id, agencyId: req.user.agencyId },
      input,
      { new: true }
    );
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }
    res.json(client.toJSON());
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: error.errors[0].message, field: error.errors[0].path.join('.') });
    }
    next(error);
  }
});

clientRouter.delete('/:id', authorize('Owner', 'Manager'), async (req, res, next) => {
  try {
    const client = await Client.findOneAndDelete({ _id: req.params.id, agencyId: req.user.agencyId });
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});
