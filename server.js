const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');


// Import route files
const authRoutes = require('./routes/authRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const menuRoutes = require('./routes/menuRoutes');
const reservationRoutes = require('./routes/reservationRoutes');
const orderRoutes = require('./routes/orderRoutes');
const promotionRoutes = require('./routes/promotionRoutes');

// Load environment variables
dotenv.config();
console.log("Mongo URI:", process.env.MONGODB_URI);

// Connect to MongoDB
connectDB();

// Initialize app
const app = express();
const path = require('path');

// Middleware
app.use(express.json());
app.use(cors());

//Images
app.use('/menu',express.static('public/menu'));
// Routes
app.use('/api/auth', authRoutes);
app.use('/api/booking', bookingRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/orders', orderRoutes);
app.use('/promotions',express.static(path.join(__dirname, 'public/promotions')));
app.use('/api/promotions', promotionRoutes);


// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});