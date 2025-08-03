const mongoose = require('mongoose');
const promotionSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String,
  validUntil: Date
}, { timestamps:true });
module.exports = mongoose.model('Promotion', promotionSchema);
