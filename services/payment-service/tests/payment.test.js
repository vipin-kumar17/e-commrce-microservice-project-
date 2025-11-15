require("dotenv").config();
const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");
const Payment = require("../src/models/paymentModel");

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 30000,
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});

afterEach(async () => {
  await Payment.deleteMany({});
});

describe("Payment API Tests", () => {
  test("Create payment via POST /api/payments", async () => {
    const res = await request(app).post("/api/payments").send({
      orderId: "ord-123",
      totalAmount: 250,
      userId: "user-1",
      method: "dummy"
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.orderId).toBe("ord-123");
    expect(res.body.amount).toBe(250);
    expect(res.body.status).toBe("paid");
  });

  test("Process order event via POST /api/payments/process-order", async () => {
    const res = await request(app).post("/api/payments/process-order").send({
      orderId: "ord-999",
      totalAmount: 999,
      userId: "user-2"
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.orderId).toBe("ord-999");
    expect(res.body.status).toBe("paid");
  });
});
