require("dotenv").config();
const amqp = require("amqplib");
const { orderConsumer } = require("./consumers/orderConsumer");
const { paymentConsumer } = require("./consumers/paymentConsumer");

async function startBroker() {
  try {
    const connection = await amqp.connect(process.env.RABBITMQ_URL);
    const channel = await connection.createChannel();

    console.log("✅ RabbitMQ Connected Successfully");

    await orderConsumer(channel);
    await paymentConsumer(channel);

    console.log("🚀 Message Broker Started");
  } catch (err) {
    console.error("❌ Broker Failed:", err);
  }
}

startBroker();
