const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  name: String,
  phone: String,
  orderType: { type: String, enum: ['takeaway', 'delivery'] },
  paymentMethod: { type: String, enum: ['counter', 'cod'] },
  address: String,
  notes: String,

  items: [
    {
      itemId: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
      name: String,
      price: Number,
      qty: Number
    }
  ],

  total: Number,
  status: { type: String, default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
