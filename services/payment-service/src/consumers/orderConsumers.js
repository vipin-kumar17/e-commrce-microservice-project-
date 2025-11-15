const { consume } = require("../utils/rabbitmq");
const { processPayment } = require("../services/paymentProcessor");

function startOrderConsumer() {
  console.log("📩 Waiting for ORDER events...");

  consume("ORDER_QUEUE", async (payload) => {
    console.log("📦 ORDER Event Received:", payload);

    const { event, data } = payload;

    if (event === "ORDER_CREATED") {
      try {
        await processPayment(process.env.RABBITMQ_URL, data);
        console.log("✅ Payment Processed:", data.orderId);
      } catch (err) {
        console.error("❌ Payment Processing Failed:", err);
      }
    } else {
      console.log("⚠ Unknown Event:", event);
    }
  })
    .then(() => {
      console.log("✅ Consumer started successfully");
    })
    .catch((error) => {
      console.error("❌ Failed to start Order Consumer:", error);
      console.log("🔁 Retrying in 5 seconds...");
      setTimeout(startOrderConsumer, 5000);
    });
}

module.exports = { startOrderConsumer };
