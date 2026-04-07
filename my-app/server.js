const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { connectDB } = require('./config/database');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to PostgreSQL
connectDB();

// Routes
app.use('/api/items', require('./routes/itemRoutes'));

// Basic route
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running!', status: 'OK', database: 'PostgreSQL' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});