const Reservation = require('../models/Reservation'); 
 
exports.getReservations = async (req, res) => { 
  try { 
    const reservations = await Reservation.find(); 
    res.json(reservations); 
  } catch (err) { 
    res.status(500).json({ error: err.message }); 
  } 
};
exports.createReservation = async (req, res) => { 
  try { 
    const reservation = new Reservation(req.body); 
    const saved = await reservation.save(); 
    res.status(201).json(saved); 
  } catch (err) { 
    res.status(400).json({ error: err.message }); 
  } 
};