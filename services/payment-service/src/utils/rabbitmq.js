// await publish("PAYMENT_QUEUE", "PAYMENT_COMPLETED", {
//     orderId,
//     paymentId: payment._id.toString(),
//     status: payment.status
//   });
const amqp = require("amqplib");

let connection;
let channel;

function connectRabbit(rabbitUrl) {
  return amqp
    .connect(rabbitUrl)
    .then((conn) => {
      connection = conn;
      return conn.createChannel();
    })
    .then((ch) => {
      channel = ch;
      console.log("✅ RabbitMQ Connected");
      return { channel };
    })
    .catch((err) => {
      console.error("❌ RabbitMQ Connection Error:", err.message);
      setTimeout(() => connectRabbit(rabbitUrl), 5000);
    });
}

function createQueue(channel, queueName) {
  return channel.assertQueue(queueName, { durable: true });
}

function publish(queueName, event, data) {
  if (!channel) {
    console.error("❌ Channel not ready for publish");
    return;
  }

  const payload = JSON.stringify({ event, data });
  channel.assertQueue(queueName, { durable: true });
  channel.sendToQueue(queueName, Buffer.from(payload));
  console.log(`📤 Event Sent → ${queueName}:`, event);
}

function consume(queueName, callback) {
  if (!channel) {
    console.error("❌ Channel not ready for consume");
    return Promise.reject("Channel missing");
  }

  return channel
    .assertQueue(queueName, { durable: true })
    .then(() => {
      console.log(`📩 Listening on Queue: ${queueName}`);
      channel.consume(queueName, async (message) => {
        const payload = JSON.parse(message.content.toString());
        await callback(payload);
        channel.ack(message);
      });
    });
}

module.exports = {
  connectRabbit,
  createQueue,
  publish,
  consume,
};
