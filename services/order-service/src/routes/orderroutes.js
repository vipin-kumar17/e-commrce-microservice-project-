const express = require("express");
const router = express.Router();
const auth = require("../../middleware/auth");

const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder
} = require("../controllers/orderController");


router.post("/", auth , createOrder);
router.get("/", auth , getOrders);
router.get("/:id", getOrderById);
router.put("/:id", updateOrder);
router.delete("/:id", deleteOrder);


module.exports = router;

