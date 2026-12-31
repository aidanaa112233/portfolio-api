const express = require('express');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api/profiles', profileRoutes);

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Centralized error handler
app.use((err, req, res, next) => {
  if (err.status === 400) {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
