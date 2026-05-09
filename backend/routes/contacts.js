const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// POST /api/contacts
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ message: 'All fields required' });

    const c = new Contact({ name, email, message });
    const saved = await c.save();
    // optional: send email with nodemailer here
    res.status(201).json({ message: 'Message received', id: saved._id });
  } catch (err) {
    res.status(500).json({ message: 'Failed to save contact' });
  }
});

module.exports = router;
