const MenuItem = require('../models/MenuItem'); 
 
exports.getMenuItems = async (req, res) => { 
  try { 
    const items = await MenuItem.find(); 
    res.json(items); 
  } catch (err) { 
    res.status(500).json({ error: err.message }); 
  } 
}; 
 
exports.createMenuItem = async (req, res) => { 
  try { 
    const newItem = new MenuItem(req.body); 
    const saved = await newItem.save(); 
    res.status(201).json(saved); 
  } catch (err) { 
    res.status(400).json({ error: err.message }); 
  } 
};