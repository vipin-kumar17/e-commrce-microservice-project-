const request = require("supertest");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app = require("../app");
const User = require("../models/userModel");

dotenv.config({ path: __dirname + "/../../.env.test" });

describe("Auth API Tests ✅", () => {
  const userData = {
    name: "Test User",
    email: "test@example.com",
    password: "123456"
  };

  beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI_TEST);
    console.log("✅ MongoDB Connected for Testing Auth Service");
  });

  afterAll(async () => {
    await User.deleteMany({});
    await mongoose.connection.close();
  });

  test("Register User ✅", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send(userData);

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe("User Registered Successfully ✅");
  });

  test("Login User ✅", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: userData.email, password: userData.password });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Login Successful ✅");


    expect(res.headers["set-cookie"]).toBeDefined();
  });

  test("Access Protected Route ✅", async () => {
    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({ email: userData.email, password: userData.password });
  
    const cookie = loginRes.headers["set-cookie"];
  
    const token = cookie[0].split("=")[1];
  
    const res = await request(app)
      .get("/api/auth/profile")
      .set("Authorization", `Bearer ${token}`)
      .set("Cookie", cookie.join(";"));
  
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Protected Profile ✅");
  });
  
  test("Logout ✅", async () => {
    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({ email: userData.email, password: userData.password });

    const cookie = loginRes.headers["set-cookie"];

    const res = await request(app)
      .post("/api/auth/logout")
      .set("Cookie", cookie);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Logged out successfully ✅");
  });
});
