const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");
const dotenv = require("dotenv");
const Order = require("../src/models/orderModel");

dotenv.config({ path: __dirname + "/../.env.test"  });

describe("Order API CRUD Tests", () => {

  const orderData = {
    userId: "test-user-123",
    items: [{ productId: "12345", name: "Phone", qty: 1 }],
    totalAmount: 200,
  };

  let createdOrderId = null;

  beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI_TEST);
    console.log("✅ MongoDB Connected for Testing");
  });

  afterAll(async () => {
    await Order.deleteMany({});
    await mongoose.connection.close();
  });

  test("Create Order ✅", async () => {
    const res = await request(app).post("/api/orders").send(orderData);

    createdOrderId = res.body._id;

    expect(res.statusCode).toBe(201);
    expect(res.body.userId).toBe(orderData.userId);
    expect(res.body.items.length).toBe(1);
    expect(res.body.totalAmount).toBe(orderData.totalAmount);
  });

  test("Get All Orders ✅", async () => {
    const res = await request(app).get("/api/orders");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("Get Order by ID ✅", async () => {
    const res = await request(app).get(`/api/orders/${createdOrderId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body._id).toBe(createdOrderId);
  });

  test("Update Order ✅", async () => {
    const res = await request(app)
      .put(`/api/orders/${createdOrderId}`)
      .send({ totalAmount: 300 });

    expect(res.statusCode).toBe(200);
    expect(res.body.totalAmount).toBe(300);
  });

  test("Delete Order ✅", async () => {
    const res = await request(app).delete(`/api/orders/${createdOrderId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Order deleted ✅");
  });
});
