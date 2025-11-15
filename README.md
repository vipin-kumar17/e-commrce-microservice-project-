# E-Commerce Microservices (MERN) – Project Documentation

## 📌 Overview

This project is a **MERN-based E‑Commerce Microservice Architecture** containing a total of **6 services**:

* **Auth Service**
* **User Service**
* **Product Service**
* **Order Service**
* **Payment Service**
* **Message Broker (RabbitMQ)**

Each service runs independently with its own environment variables and internal logic. Communication happens via **RabbitMQ** events.

---

## 🚀 Tech Stack

**Backend:** Node.js, Express.js, MongoDB, Mongoose
**Message Queue:** RabbitMQ
**Auth:** JWT (Access Tokens)
**Payment:** Razorpay (Test Mode)
**Testing:** Jest + Supertest 


---

Each service has its own:

* `server.js`
* `routes/`
* `controllers/`
* `models/`
* `.env`
* `jest.config.js` (if required)

---

## 🔐 Environment Variables

Each microservice contains its own `.env` file. Below are the universal variables used across services:

```
MONGO_URI=
JWT_SECRET=
JWT_EXPIRE=
PORT=
RABBITMQ_URL=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

### ✔ Test Environment (`.env.test`)

Jest testing uses:

```
MONGO_URI=
JWT_SECRET=
JWT_EXPIRE=
PORT=
RABBITMQ_URL=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

---

## ▶️ Running the Project

Each service needs to be started manually or via a PM2/Monorepo setup.

### Start a single service

```
cd auth-service
npm install
npm start
```

### Run in development mode (if nodemon installed)

```
npm run dev
```

---

## 🧪 Running Tests (Jest)

Each service contains its own test setup using:

* `jest`
* `supertest`

### Run all tests for a service:

```
npm test
```

Environment automatically loads `.env.test`.

---

## 📡 Message Broker (RabbitMQ)

This project uses RabbitMQ for event-based communication.

Events may include:

* `USER_CREATED`
* `ORDER_PLACED`
* `PAYMENT_SUCCESS`
* etc.

Broker service listens and publishes using a shared utility.

---

## 💳 Payment Flow (Razorpay)

Payment service integrates Razorpay using **Key ID & Secret** stored in `.env`.

* Orders → Payment Intent
* Payment Verification
* Publish `PAYMENT_SUCCESS` Event

---

## 📦 Deployment Guide
 Nginx 

---

## 🙌 Contribution

You may add contribution rules later once the project is open-source.

---

