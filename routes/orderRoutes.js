const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST create order
router.post('/', async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.status(201).json({ message: 'order saved' });
  } catch (err) {
    console.error(err); res.status(500).json({ error: 'failed' });
  }
});

// GET all orders (admin)
router.get('/', async (_, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'failed' });
  }
});

module.exports = router;
