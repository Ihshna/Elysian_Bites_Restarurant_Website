const Reservation = require('../models/Reservation'); 
const Order = require('../models/Order'); 
 
exports.getUserDashboard = async (req, res) => { 
  const userId = req.params.userId; 
  const reservations = await Reservation.find({ user: userId, status: { $in: ['confirmed', 'waiting'] } }); 
  const orders = await Order.find({ user: userId }); 
  res.json({ reservations, orders }); 
}; 
 
