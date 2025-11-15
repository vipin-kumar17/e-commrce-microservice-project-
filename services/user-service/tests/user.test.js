const path = require("path");
require("dotenv").config({
  path: path.resolve(__dirname, "../.env.test"),
});

console.log("✅ Test MONGO_URI:", process.env.MONGO_URI);
console.log("✅ Loaded JWT_SECRET:", process.env.JWT_SECRET);

const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");

describe("User Service API Tests", () => {

  beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    if (mongoose.connection.readyState !== 1) {
      throw new Error("MongoDB not connected!");
    }

    await mongoose.connection.db.dropDatabase();
  }, 20000);

  afterAll(async () => {
    await mongoose.connection.close();
  });

  const userData = {
    name: "Test User",
    email: "test@example.com",
    password: "123456",
  };

  test("POST /api/users/register -> should register a new user", async () => {
    const res = await request(app)
      .post("/api/users/register")
      .send(userData);

    expect(res.statusCode).toBe(201);
    expect(res.body.email).toBe(userData.email);
  });

  test("POST /api/users/login -> should login an existing user", async () => {
    const res = await request(app)
      .post("/api/users/login")
      .send({
        email: userData.email,
        password: userData.password,
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});
