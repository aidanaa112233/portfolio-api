require('dotenv').config();

const express = require('express');
const pool = require('./config/db');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
const PORT = 3000;

// JSON middleware
app.use(express.json());

// Profile routes
app.use('/api/profiles', profileRoutes);

// Unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found'
  });
});

// Centralized error handler
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: 'Invalid JSON'
    });
  }

  if (err.code === '23505') {
    return res.status(409).json({
      error: 'Email already exists'
    });
  }

  console.error('Unexpected server error');

  res.status(500).json({
    error: 'Internal server error'
  });
});

// Verify database connection before starting
async function startServer() {
  try {
    const result = await pool.query(
      'SELECT current_database() AS db'
    );

    const database = result.rows[0].db;

    if (database !== 'portfolio_db') {
      throw new Error('Incorrect database');
    }

    console.log(`Connected to database: ${database}`);

    app.listen(PORT, () => {
      console.log(
        `Server is running on http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error('Database connection failed');
    process.exit(1);
  }
}

startServer();