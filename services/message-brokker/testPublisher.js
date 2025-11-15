const { publishEvent } = require("./message-brokker/publisher")
const events = require("./events");

publishEvent(events.ORDER_CREATED, {
  orderId: "101",
  userId: "555",
  items: ["shoe", "shirt"],
  totalAmount: 1200,
});
