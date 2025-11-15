const amqplib = require("amqplib");

const RABBIT_URL = process.env.RABBITMQ_URL || "amqp://localhost";
const isTestMode = process.env.NODE_ENV === "test";

async function createChannel() {
  if (isTestMode) {
    console.log("🧪 TEST MODE - RabbitMQ disabled");
    return null;
  }

  const conn = await amqplib.connect(RABBIT_URL);
  const channel = await conn.createChannel();
  return { conn, channel };
}

async function publish(queue, eventName, payload) {
  if (isTestMode) {
    console.log("🧪 TEST MODE - RabbitMQ publish skipped ✅");
    return;
  }

  const { channel } = await createChannel();
  const msg = JSON.stringify({ event: eventName, data: payload, ts: Date.now() });

  await channel.assertQueue(queue, { durable: true });
  channel.sendToQueue(queue, Buffer.from(msg), { persistent: true });

  setTimeout(() => {
    try { channel.close(); } catch {}
  }, 200);
}

async function consume(queue, handler) {
  if (isTestMode) {
    console.log("🧪 TEST MODE - RabbitMQ consume skipped ✅");
    return;
  }

  const { channel } = await createChannel();
  await channel.assertQueue(queue, { durable: true });

  channel.consume(queue, async (msg) => {
    const payload = JSON.parse(msg.content.toString());
    await handler(payload);
    channel.ack(msg);
  });

  console.log("📥 Listening queue:", queue);
}

module.exports = { publish, consume };
