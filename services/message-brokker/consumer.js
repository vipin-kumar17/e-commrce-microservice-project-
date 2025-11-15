// message-broker/consumer.js
const { getChannel, EXCHANGE, isTest } = require("./connection");

async function createConsumer(queueName, bindingKeys = [], onMessage) {
  // bindingKeys: array of event names/routing keys
  if (isTest) {
    console.log(`🧪 TEST MODE: createConsumer skipped for ${queueName}`);
    return;
  }

  const channel = await getChannel();
  await channel.assertQueue(queueName, { durable: true });

  // bind queue to each event key
  for (const key of bindingKeys) {
    await channel.bindQueue(queueName, EXCHANGE, key);
  }

  channel.consume(queueName, async (msg) => {
    if (!msg) return;
    try {
      const payload = JSON.parse(msg.content.toString());
      await onMessage(payload);
      channel.ack(msg);
    } catch (err) {
      console.error("Consumer handler error:", err);
      // nack with requeue = false to avoid stuck loops — configure as needed
      channel.nack(msg, false, false);
    }
  });

  console.log(`📥 Consumer started: ${queueName} (keys: ${bindingKeys.join(", ")})`);
}

module.exports = { createConsumer };
