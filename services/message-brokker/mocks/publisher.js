const { getChannel } = require("./connection");
const isTest = process.env.NODE_ENV === "test";

async function publishEvent(event, payload) {
    if (isTest) {
        console.log("🧪Test Mode: Event publish skip ✅", event);
        return;
    }

    const channel = await getChannel();
    await channel.assertQueue(event);

    channel.sendToQueue(event, Buffer.from(JSON.stringify(payload)));
    console.log("📤 Event Sent:", event);
}

module.exports = { publishEvent };
