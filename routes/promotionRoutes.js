const express = require('express');
const multer = require('multer');
const router = express.Router();
const Promotion = require('../models/Promotion');

const upload = multer({ dest: 'public/promotions/' });

router.post('/', upload.single('image'), async (req,res)=>{
  try{
    const { title, description, validUntil } = req.body;
    const image = req.file ? `/promotions/${req.file.filename}` : '';
    await Promotion.create({ title, description, validUntil, image });
    res.status(201).json({ message:'created' });
  }catch(e){ res.status(500).json({ error:'fail' }); }
});

router.get('/', async (_,res)=>{ res.json(await Promotion.find().sort({createdAt:-1})); });

router.delete('/:id', async (req,res)=>{
  await Promotion.findByIdAndDelete(req.params.id);
  res.json({ message:'deleted' });
});

module.exports = router;
