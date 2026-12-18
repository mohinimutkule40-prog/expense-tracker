const express = require('express');
const Expense = require('../models/Expense');

const router = express.Router();

// Turns "2026-12" into the start and end of that month
function monthRange(month) {
  const [year, mon] = month.split('-').map(Number);
  return { $gte: new Date(Date.UTC(year, mon - 1, 1)), $lt: new Date(Date.UTC(year, mon, 1)) };
}

// Builds the filter from ?category=Food&month=2026-12
function buildFilter(query) {
  const filter = {};
  if (query.category) filter.category = query.category;
  if (query.month && /^\d{4}-(0[1-9]|1[0-2])$/.test(query.month)) filter.date = monthRange(query.month);
  return filter;
}

// GET all expenses (newest first)
router.get('/', async (req, res, next) => {
  try {
    const expenses = await Expense.find(buildFilter(req.query)).sort({ date: -1 });
    res.json(expenses);
  } catch (err) { next(err); }
});

// GET totals: overall and per category
router.get('/summary', async (req, res, next) => {
  try {
    const filter = buildFilter(req.query);
    const byCategory = await Expense.aggregate([
      { $match: filter },
      { $group: { _id: '$category', total: { $sum: '$amount' } } },
    ]);
    const total = byCategory.reduce((sum, c) => sum + c.total, 0);
    res.json({ total, byCategory });
  } catch (err) { next(err); }
});

// POST add a new expense
router.post('/', async (req, res, next) => {
  try {
    const expense = await Expense.create(req.body);
    res.status(201).json(expense);
  } catch (err) { next(err); }
});

// PUT update an expense
router.put('/:id', async (req, res, next) => {
  try {
    const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.json(expense);
  } catch (err) { next(err); }
});

// DELETE an expense
router.delete('/:id', async (req, res, next) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.json({ message: 'Expense deleted' });
  } catch (err) { next(err); }
});

module.exports = router;