const { getChannel } = require("../connection");
const events = require("../events");

async function orderConsumer(channel) {
  await channel.assertQueue(events.PAYMENT_COMPLETED);

  channel.consume(events.PAYMENT_COMPLETED, async (msg) => {
    const data = JSON.parse(msg.content.toString());
    console.log("📩 Order Service updating:", data);

    // Yahan Order DB update kar sakte ho
    channel.ack(msg);
  });

  console.log("✅ Order Consumer Listening...");
}

module.exports = { orderConsumer };
