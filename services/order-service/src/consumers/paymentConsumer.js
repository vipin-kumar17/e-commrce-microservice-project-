// src/consumers/paymentConsumer.js (new file)
const Order = require("../models/orderModel");
const { consume } = require("../../utils/rabbitmq");

async function startPaymentConsumer() {
  await consume("PAYMENT_QUEUE", async (payload) => {
    const { event, data } = payload;
    if (event === "PAYMENT_COMPLETED") {
      const { orderId, paymentId, status } = data;
      console.log("Received PAYMENT_COMPLETED", data);
      // update order
      await Order.findByIdAndUpdate(orderId, { status: status === "paid" ? "paid" : status });
    }
  });
}

module.exports = { startPaymentConsumer };
