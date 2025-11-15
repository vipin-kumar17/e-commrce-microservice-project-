// message-broker/consumers/userConsumer.js
const { createConsumer } = require("../consumer");
const events = require("../events");

async function userRegisteredHandler(payload) {
  const { event, data } = payload;
  if (event === events.USER_REGISTERED) {
    console.log("userConsumer: USER_REGISTERED", data);
    // e.g. create user profile, send welcome email etc.
  }
}

async function startUserConsumer() {
  await createConsumer("user.register.queue", [events.USER_REGISTERED], userRegisteredHandler);
}

module.exports = { startUserConsumer };
