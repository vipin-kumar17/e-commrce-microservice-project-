const { createConsumer } = require("../consumer");
const events = require("../events");
const Order = require("../../order-service/src/models/orderModel"); 

async function paymentHandler(payload) {
  const { event, data } = payload;
  if (event === events.PAYMENT_COMPLETED) {
    const { orderId, paymentId, status } = data;
    console.log("🔔 paymentConsumer received:", data);

    try {
      await Order.findByIdAndUpdate(orderId, { status: status || "paid" });
      console.log(`✅ Order ${orderId} updated to status: ${status || "paid"}`);
    } catch (err) {
      console.error("paymentConsumer - DB update error:", err.message);
    }
  }
}

async function paymentConsumer() {
  await createConsumer("order.payment.queue", [events.PAYMENT_COMPLETED], paymentHandler);
  console.log("✅ Payment Consumer Listening...");
}

module.exports = { paymentConsumer };
