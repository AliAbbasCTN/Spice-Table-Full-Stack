const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
require('dotenv').config();

console.log("✅ Starting Spice Table backend...");

// Import Routes
const menuRoutes = require('./routes/menu');
const orderRoutes = require('./routes/orders');
const contactRoutes = require('./routes/contacts');
const userRoutes = require('./routes/userRoutes'); // ✅ ensure correct path

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(cookieParser());

// Connect MongoDB
const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/spicetable';
mongoose.connect(MONGO)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Mount Routes
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/users', userRoutes); // ✅ mount authentication routes

console.log("✅ Mounted route /api/users");

// Root Route
app.get('/', (req, res) => {
  res.send('🍛 Spice Table backend running');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
