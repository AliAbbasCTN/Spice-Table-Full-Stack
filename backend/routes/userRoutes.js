console.log("✅ userRoutes.js loaded successfully");

const express = require('express');
const router = express.Router();

const { registerUser, loginUser } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected route example
router.get('/profile', protect, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
