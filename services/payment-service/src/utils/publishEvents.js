// helper to publish events
const { connectRabbit } = require("../config/rabbitmq");

async function publishEvent(rabbitUrl, queueName, data) {
  const { channel } = await connectRabbit(rabbitUrl);
  const payload = Buffer.from(JSON.stringify(data));
  // persistent true
  await channel.sendToQueue(queueName, payload, { persistent: true });
}

module.exports = { publishEvent };
