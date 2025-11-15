const Order = require("../models/orderModel");
const { publish } = require("../../utils/rabbitmq");

const isTestMode = process.env.NODE_ENV === "test"; // ✅ Test mode check

exports.createOrder = async (req, res) => {
  try {
    const { userId, items, totalAmount } = req.body;

    const newOrder = await Order.create({
      userId,
      items,
      totalAmount,
    });

    if (!isTestMode) {
      await publish("ORDER_CREATED", "OrderCreated", {
        orderId: newOrder._id.toString(),
        userId,
        items,
        totalAmount,
      });
    } else {
      console.log("🧪 TEST MODE - RabbitMQ Publish Skipped ✅");
    }

    res.status(201).json(newOrder);
  } catch (error) {
    console.error("❌ Create Order Error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order Not Found" });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateOrder = async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: "Order Not Found" });
    }

    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder)
      return res.status(404).json({ message: "Order Not Found" });

    res.json({ message: "Order deleted ✅" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.resetOrders = async () => {
  await Order.deleteMany({});
};
