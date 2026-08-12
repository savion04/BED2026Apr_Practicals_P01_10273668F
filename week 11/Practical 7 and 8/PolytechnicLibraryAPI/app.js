const express = require('express');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
app.use(express.json());

app.use('/', authRoutes);       // POST /register, POST /login
app.use('/books', bookRoutes);  // GET /books, PUT /books/:bookId/availability

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Polytechnic Library API running on port ${PORT}`);
});