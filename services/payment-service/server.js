require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");
const amqplib = require("amqplib");

const PORT = process.env.PORT || 5005;
const RABBIT_URL = process.env.RABBITMQ_URL || "amqp://localhost";

async function startServer() {
  try {
    await connectDB(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected Successfully");

    const conn = await amqplib.connect(RABBIT_URL);
    const channel = await conn.createChannel();
    console.log("✅ RabbitMQ Connected");

    // ✅ Queue declare karna ZAROOORI hai
    await channel.assertQueue("ORDER_CREATED", { durable: true });

    // ✅ Consumer
    channel.consume("ORDER_CREATED", async (msg) => {
      const order = JSON.parse(msg.content.toString());
      console.log("📩 ORDER Event Received:", order);

      // Dummy payment process
      console.log("💳 Payment processed for:", order.orderId);

      channel.ack(msg);
    });

    app.listen(PORT, () =>
      console.log(`🚀 Payment Service running on PORT ${PORT}`)
    );

  } catch (err) {
    console.error("❌ Startup Error:", err.message);
    setTimeout(startServer, 5000);
  }
}

startServer();
