const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { testConnection } = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api/students', studentRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Student Management API is running', version: '2.0.0' });
});

// Dashboard page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API Docs page
app.get('/docs', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'docs.html'));
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Centralized error handler
app.use(errorHandler);

// Start server
async function start() {
  await testConnection();
  app.listen(PORT, () => {
    console.log(`\x1b[35m✦ Student Management API v2.0\x1b[0m`);
    console.log(`  Dashboard: http://localhost:${PORT}`);
    console.log(`  API Docs:  http://localhost:${PORT}/docs`);
    console.log(`  API Base:  http://localhost:${PORT}/api/students`);
  });
}

start();
