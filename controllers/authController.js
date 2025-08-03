const jwt = require('jsonwebtoken'); 
const User = require('../models/User'); 
const transporter = require('../config/mailer'); 
 
exports.register = async (req, res) => { 
  const { name, email, password } = req.body; 
  try { 
    const user = new User({ name, email, password }); 
    await user.save(); 
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' }); 
    // send verification email 
    const url = `${process.env.FRONTEND_URL}/verify/${token}`; 
    await transporter.sendMail({ 
      to: email, 
      subject: 'Verify your email', 
      html: `Click <a href="${url}">here</a> to verify your email.` 
    }); 
    res.status(201).json({ message: 'Registration successful, please verify your email.' }); 
  } catch (err) { 
    res.status(400).json({ error: err.message }); 
  } 
}; 
 
exports.verifyEmail = async (req, res) => { 
  const { token } = req.params; 
  try { 
    const { id } = jwt.verify(token, process.env.JWT_SECRET); 
    await User.findByIdAndUpdate(id, { emailVerified: true }); 
    res.json({ message: 'Email verified successfully.' }); 
  } catch (err) { 
    res.status(400).json({ error: 'Invalid or expired token.' }); 
  } 
}; 
 
exports.login = async (req, res) => { 
  const { email, password } = req.body; 
  try { 
    const user = await User.findOne({ email }); 
    if (!user) return res.status(401).json({ error: 'Invalid credentials.' }); 
    const match = await user.comparePassword(password); 
    if (!match) return res.status(401).json({ error: 'Invalid credentials.' }); 
    if (!user.emailVerified) return res.status(401).json({ error: 'Please verify your email first.' }); 
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' }); 
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } }); 
  } catch (err) { 
    res.status(500).json({ error: err.message }); 
  } 
}; 