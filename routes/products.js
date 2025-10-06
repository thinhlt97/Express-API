// routes/products.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const protect = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

// Create product (logged-in users)
router.post('/', protect, async (req, res) => {
  try {
    const { name, price, category } = req.body;
    const p = await Product.create({ name, price, category });
    res.status(201).json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all products (public)
router.get('/', async (req, res) => {
  const query = {};
  if (req.query.minPrice) query.price = { ...query.price, $gte: Number(req.query.minPrice) };
  if (req.query.maxPrice) query.price = { ...query.price, $lte: Number(req.query.maxPrice) };
  if (req.query.name) query.name = { $regex: req.query.name, $options: 'i' };

  const products = await Product.find(query).sort({ createdAt: -1 }).limit(200);
  res.json(products);
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ error: 'Product not found' });
    res.json(p);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

// Update product (logged-in users)
router.put('/:id', protect, async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'Product not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete (only admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const removed = await Product.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Deleted', product: removed });
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

module.exports = router;
