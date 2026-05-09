const express = require('express');
const router = express.Router();
const TestItem = require('../models/TestItem');

// GET all test items
router.get('/', async (req, res) => {
    try {
        const items = await TestItem.find();
        res.json(items);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new test item
router.post('/', async (req, res) => {
    try {
        const newItem = new TestItem(req.body);
        const saved = await newItem.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
