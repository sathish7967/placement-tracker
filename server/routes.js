import { Router } from 'express';
import Application, { STATUSES } from './Application.js';
import mongoose from 'mongoose';

const router = Router();
const FIELDS = ['company', 'role', 'status', 'packageLpa', 'nextDate'];

// Accept only known fields, so clients cannot set _id, createdAt, etc.
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => f in body).map((f) => [f, body[f]]));

// Treat user search text literally, not as a regular expression.
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const notFound = (res) => res.status(404).json({ message: 'Application not found' });

router.get('/', async (req, res) => {
  const { status, search } = req.query;
  const filter = {};

  // Reject requests that supply an invalid status value
  if (status && !STATUSES.includes(status)) {
    return res.status(400).json({
      message: `Invalid status '${status}'. Allowed values: ${STATUSES.join(', ')}`,
    });
  }

  if (STATUSES.includes(status)) filter.status = status;

  if (typeof search === 'string' && search.trim()) {
    const regex = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [{ company: regex }, { role: regex }];
  }
  res.json(await Application.find(filter).sort({ createdAt: -1 }));
});

router.get('/stats', async (req, res) => {
  const rows = await Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
  const stats = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  rows.forEach((r) => (stats[r._id] = r.count));
  res.json(stats);
});

router.post('/', async (req, res) => {
  res.status(201).json(await Application.create(pick(req.body)));
});

router.patch('/:id', async (req, res) => {
  const idStr = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(idStr)) {
    return res.status(400).json({ message: 'Invalid application ID' });
  }
  const updates = pick(req.body);
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: 'No valid fields provided to update' });
  }
  const doc = await Application.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  doc ? res.json(doc) : notFound(res);
});

router.delete('/:id', async (req, res) => {
  const idStr = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(idStr)) {
    return res.status(400).json({ message: 'Invalid application ID' });
  }
  const doc = await Application.findByIdAndDelete(idStr);
  doc ? res.status(204).end() : notFound(res);
});

export default router;
