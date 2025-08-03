const Promotion = require('../models/Promotion'); 
 
exports.getPromotions = async (req, res) => { 
  try { 
    const promos = await Promotion.find(); 
    res.json(promos); 
  } catch (err) { 
    res.status(500).json({ error: err.message }); 
  } 
}; 
 
exports.createPromotion = async (req, res) => { 
  try { 
    const promo = new Promotion(req.body); 
    const saved = await promo.save(); 
    res.status(201).json(saved); 
  } catch (err) { 
    res.status(400).json({ error: err.message }); 
  } 
};