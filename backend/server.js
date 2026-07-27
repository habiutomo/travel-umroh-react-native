require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./config/database');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/packages', require('./routes/packages'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/banners', require('./routes/banners'));
app.use('/api/branches', require('./routes/branches'));
app.use('/api/faqs', require('./routes/faqs'));
app.use('/api/testimonials', require('./routes/testimonials'));
app.use('/api/users', require('./routes/users'));
app.use('/api/wallet', require('./routes/wallet'));

app.get('/', (req, res) => {
  res.json({ message: 'Umrona Travel API v1.0' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
