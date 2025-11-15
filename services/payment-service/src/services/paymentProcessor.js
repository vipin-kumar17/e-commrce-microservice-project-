const Razorpay = require("razorpay");
const Payment = require("../models/paymentModel");
const { publishEvent } = require("../utils/publishEvents");

let processPayment;

// ✅ TEST MODE
if (process.env.NODE_ENV === "test") {
  console.log("✅ Running in TEST MODE - Skipping Razorpay & RabbitMQ");

  processPayment = async (_rabbitUrl, orderPayload) => {
    return await Payment.create({
      orderId: orderPayload.orderId,
      userId: orderPayload.userId,
      amount: orderPayload.totalAmount,
      method: "test-mode",
      status: "paid",
      transactionId: "TEST_" + Date.now(),
    });
  };

} else {
  // ✅ PRODUCTION MODE WITH RAZORPAY
  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

  processPayment = async (rabbitUrl, orderPayload) => {
    try {
      const { orderId, totalAmount, userId, method } = orderPayload;

      const razorOrder = await razorpay.orders.create({
        amount: totalAmount * 100,
        currency: "INR",
        receipt: "rcpt_" + orderId,
      });

      const payment = await Payment.create({
        orderId,
        userId,
        amount: totalAmount,
        method: method || "razorpay",
        status: "pending",
        transactionId: razorOrder.id,
      });

      payment.status = "paid";
      await payment.save();

      if (rabbitUrl && rabbitUrl !== "TEST") {
        await publishEvent(rabbitUrl, "PAYMENT_COMPLETED", {
          orderId,
          paymentId: payment._id.toString(),
          status: payment.status,
        });
      }

      return payment;
    } catch (err) {
      console.log("❌ Payment Error:", err.message);
      throw new Error("Payment Processing Failed");
    }
  };
}

module.exports = { processPayment };
