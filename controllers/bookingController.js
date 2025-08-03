const Reservation = require('../models/Reservation'); 
const Table = require('../models/Table'); 
const transporterBooking = require('../config/mailer'); 
 
exports.checkAvailability = async (req,res) => { 
  const {date,time,partySize}=req.query; 
  const tables=await Table.find(); 
  const booked=await Reservation.find({date:new Date(date),time,status:'confirmed'}); 
  const reservedNums=booked.map(r=>r.tableNumber); 
  const available=tables.filter(t=>!reservedNums.includes(t.number)&&t.capacity>=partySize); 
  res.json(available); 
}; 
exports.createBooking = async (req,res) => { 
  const {userId, date,time,partySize,tableNumber} = req.body; 
  let status = 'confirmed'; 
  const exists = await Reservation.findOne({ date: new Date(date), time, tableNumber, status: 'confirmed' }); 
  if (exists) status='waiting'; 
  const booking=new Reservation({user:userId,date,time,partySize,tableNumber,status}); 
  await booking.save(); 
  await transporterBooking.sendMail({to:req.body.email,subject:'Booking '+status,html:`Your 
booking is ${status}`}); 
  res.status(201).json(booking); 
}; 
const bcrypt = require('bcrypt'); 
const jwt = require('jsonwebtoken'); 
const newLocal = '../models/Reservation';
/**
 * Represents the Reservation model used for handling reservation data in the application.
 * Typically interacts with the database to perform CRUD operations related to reservations.
 * @type {import('mongoose').Model}
 */

const transporter = require('../config/mailer'); 
// Check availability: returns free tables for given date & time 
exports.checkAvailability = async (req, res) => { 
  const { date, time, partySize } = req.query; 
  const allTables = await Table.find(); 
  const reserved = await Reservation.find({ date: new Date(date), time }); 
  const reservedNumbers = reserved.map(r => r.tableNumber); 
  const available = allTables.filter(t => !reservedNumbers.includes(t.number) && t.capacity >= 
partySize); 
  res.json(available); 
}; 
 
// Create reservation with optional payment 
exports.createBooking = async (req, res) => { 
  const { customerName, email, phone, date, time, partySize, tableNumber, paymentIntentId } = 
req.body; 
  try { 
    // verify table is still free 
    const exists = await Reservation.findOne({ date: new Date(date), time, tableNumber }); 
    if (exists) return res.status(400).json({ error: 'Table already booked.' }); 
 
    const booking = new Reservation({ customerName, email, phone, date, time, partySize, 
tableNumber, paymentIntentId }); 
    await booking.save(); 
 
    // send confirmation email 
    await transporter.sendMail({ 
      to: email, 
      subject: 'Your Reservation is Confirmed', 
      html: `<p>Dear ${customerName},<br/>Your reservation for ${date} at ${time} (Table 
${tableNumber}) is confirmed.<br/>Thank you!</p>` 
    }); 
 
    res.status(201).json({ message: 'Booking confirmed.', booking }); 
  } catch (err) { 
    res.status(400).json({ error: err.message }); 
  } 
}; 