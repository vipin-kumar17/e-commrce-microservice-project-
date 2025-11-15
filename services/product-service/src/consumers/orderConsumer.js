const Product = require("../models/productModel");
const { consume } = require("../utils/rabbitmq");

async function startOrderConsumer() {
  await consume("ORDER_QUEUE", async (payload) => {
    const { event, data } = payload;
    if (event === "ORDER_CREATED") {
      for (const item of data.items) {
        // assumes item has productId and quantity
        if (item.productId) {
          await Product.findByIdAndUpdate(item.productId, { $inc: { stock: -Math.abs(item.quantity || 1) } });
        }
      }
    }
  });
}

module.exports = { startOrderConsumer };
