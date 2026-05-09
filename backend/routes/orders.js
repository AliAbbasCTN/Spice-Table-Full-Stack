const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST /api/orders
router.post('/', async (req, res) => {
  try {
    const { customer_name, phone, email, address, items, subtotal, tax, total } = req.body;

    // Basic validation
    if (!customer_name || !phone || !email || !address || !items || items.length === 0) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Save
    const order = new Order({ customer_name, phone, email, address, items, subtotal, tax, total });
    const saved = await order.save();
    res.status(201).json({ message: 'Order placed', orderId: saved._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to save order' });
  }
});

// GET /api/orders (admin)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
