const router = require('express').Router();
const Application = require('../models/Application');

router.use(require('../middleware/auth'));

const pick = ({ company, role, status, deadline } = {}) =>
  JSON.parse(JSON.stringify({ company, role, status, deadline }));

router.get('/', async (req, res) => {
  const filter = { user: req.userId };
  const { status, search } = req.query;
  if (typeof status === 'string' && status) filter.status = status;
  if (typeof search === 'string' && search)
    filter.company = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  res.json(await Application.find(filter).sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  res.status(201).json(await Application.create({ ...pick(req.body), user: req.userId }));
});

router.put('/:id', async (req, res) => {
  const item = await Application.findOneAndUpdate(
    { _id: req.params.id, user: req.userId }, pick(req.body),
    { returnDocument: 'after', runValidators: true });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});

router.delete('/:id', async (req, res) => {
  const item = await Application.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
});

module.exports = router;