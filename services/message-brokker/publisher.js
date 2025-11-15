// message-broker/publisher.js
const { getChannel, EXCHANGE, isTest } = require("./connection");

async function publishEvent(eventName, payload = {}) {
  if (isTest) {
    console.log("🧪 TEST MODE: publishEvent skipped ->", eventName, payload);
    return;
  }

  const channel = await getChannel();
  const msg = Buffer.from(JSON.stringify({ event: eventName, data: payload, ts: Date.now() }));
  // Use routing key = eventName
  channel.publish(EXCHANGE, eventName, msg, { persistent: true });
  // small log
  console.log("📤 Event published:", eventName, payload);
}

module.exports = { publishEvent };
