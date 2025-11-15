// src/utils/rabbitmq.js
const amqplib = require("amqplib");

const RABBIT_URL = process.env.RABBITMQ_URL || "amqp://localhost";

async function createChannel() {
  const conn = await amqplib.connect(RABBIT_URL);
  const channel = await conn.createChannel();
  // we'll not close connection here; let process exit handle it
  return { conn, channel };
}

async function publish(queueOrExchange, eventName, payload) {
  const { channel } = await createChannel();
  // using simple queue (fanout not required). Use JSON message with event field.
  const msg = JSON.stringify({ event: eventName, data: payload, ts: Date.now() });
  await channel.assertQueue(queueOrExchange, { durable: true });
  channel.sendToQueue(queueOrExchange, Buffer.from(msg), { persistent: true });
  // keep a small delay before closing so send completes
  setTimeout(() => {
    try { channel.close(); } catch {}
  }, 500);
}

async function consume(queue, onMessage) {
  const { conn, channel } = await createChannel();
  await channel.assertQueue(queue, { durable: true });
  channel.consume(queue, async (msg) => {
    if (!msg) return;
    try {
      const payload = JSON.parse(msg.content.toString());
      await onMessage(payload);
      channel.ack(msg);
    } catch (err) {
      console.error("RabbitMQ consumer error:", err);
      channel.nack(msg, false, false); // drop or move to DLQ depending on needs
    }
  });
  return { conn, channel };
}

module.exports = { publish, consume };
