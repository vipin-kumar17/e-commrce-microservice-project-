// message-broker/consumers/productConsumer.js
const { createConsumer } = require("../consumer");
const events = require("../events");

async function orderCreatedHandler(payload) {
  const { event, data } = payload;
  if (event === events.ORDER_CREATED) {
    console.log("productConsumer: ORDER_CREATED", data);
    // reduce stock, validate items etc.
    // Example: Product.findByIdAndUpdate(...), not shown here
  }
}

async function startProductConsumer() {
  await createConsumer("product.order.queue", [events.ORDER_CREATED], orderCreatedHandler);
}

module.exports = { startProductConsumer };
