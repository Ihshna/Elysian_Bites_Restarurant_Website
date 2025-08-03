require('dotenv').config();
const Order = require('../models/Order'); 
console.log('Stripe key:', process.env.STRIPE_SECRET_KEY);
const transporterOrder = require('../config/mailer'); 

exports.createOrder = async (req, res) => {
  try {
    const { customerName, email, items } = req.body;
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0) * 100;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: total,
      currency: 'usd',
      receipt_email: email,
    });

    const order = new Order({
      customerName,
      email,
      items,
      total: total / 100,
      paymentIntentId: paymentIntent.id,
    });

    await order.save();

    await transporterOrder.sendMail({
      to: email,
      subject: 'Order Confirmation',
      html: `<p>Thank you for your order, ${customerName}.<br/>Your order ID: ${order._id}</p>`,
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.trackOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ status: 'Order received and being processed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};