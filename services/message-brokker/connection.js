// message-broker/connection.js
const amqplib = require("amqplib");

const RABBIT_URL = process.env.RABBITMQ_URL || "amqp://localhost:5672";
const EXCHANGE = process.env.RABBIT_EXCHANGE || "ecommerce";
const isTest = process.env.NODE_ENV === "test";

let connection = null;
let channel = null;

async function getChannel() {
  if (isTest) {
    // in tests we skip real RabbitMQ
    return null;
  }

  if (channel) return channel;
  connection = await amqplib.connect(RABBIT_URL);
  channel = await connection.createChannel();
  await channel.assertExchange(EXCHANGE, "topic", { durable: true });
  return channel;
}

async function closeConnection() {
  try {
    if (channel) await channel.close();
    if (connection) await connection.close();
  } catch (err) {
    console.warn("RabbitMQ close warn:", err.message);
  } finally {
    channel = null;
    connection = null;
  }
}

module.exports = { getChannel, closeConnection, EXCHANGE, isTest };
