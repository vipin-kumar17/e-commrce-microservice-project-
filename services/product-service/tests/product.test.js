const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");
const Product = require("../src/models/productModel");


beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 30000
  });
  console.log("✅ MongoDB Connected for Testing");
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

// ✅ Test Data
const productData = {
  name: "Test Product",
  description: "Test description",
  price: 100,
  category: "Mobile",
  stock: 10
};

describe("Product API CRUD Tests", () => {
  test("Create Product ✅", async () => {
    const res = await request(app).post("/api/products").send(productData);
    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe(productData.name);
  });

  test("Get All Products ✅", async () => {
    const res = await request(app).get("/api/products");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("Get product by ID ✅", async () => {
    const product = await Product.create(productData);
    const res = await request(app).get(`/api/products/${product._id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body._id).toBe(product._id.toString());
  });

  test("Update Product ✅", async () => {
    const product = await Product.create(productData);
    const res = await request(app)
      .put(`/api/products/${product._id}`)
      .send({ price: 150 });
    expect(res.statusCode).toBe(200);
    expect(res.body.price).toBe(150);
  });

  test("Delete Product ✅", async () => {
    const product = await Product.create(productData);
    const res = await request(app).delete(`/api/products/${product._id}`);
    expect(res.statusCode).toBe(200);
  });
});
