const Payment = require("../models/paymentModel");
const { processPayment } = require("../services/paymentProcessor");

exports.createPayment = async (req, res) => {
  try {
    const { orderId, totalAmount, userId, method } = req.body;
    if (!orderId || !totalAmount) return res.status(400).json({ message: "orderId & totalAmount required" });

    const payment = await Payment.create({ orderId, userId, amount: totalAmount, method, status: "paid" });
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.processOrderEvent = async (req, res) => {
  try {
    const orderPayload = req.body;
    const payment = await processPayment(process.env.RABBITMQ_URL, orderPayload);
    res.status(201).json(payment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
