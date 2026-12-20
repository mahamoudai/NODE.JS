
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(morgan('dev'));

app.use(cors({
  origin: ['http://localhost:5173', 'https://tajir.com']
}));

// Routes
const bookRoutes = require('./routes/Books');

app.use('/Books', bookRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected locally');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
