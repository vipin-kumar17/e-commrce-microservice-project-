const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  userId: { type: String, required: false },
  amount: { type: Number, required: true },
  method: { type: String, default: "dummy" }, 
  status: { type: String, enum: ["pending","paid","failed"], default: "pending" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Payment", PaymentSchema);
