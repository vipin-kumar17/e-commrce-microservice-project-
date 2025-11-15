require("dotenv").config();
const app = require('./src/app')
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 5003

connectDB();


app.listen(PORT , () => {
    console.log(`Server is running on port ${PORT}`)
})

if (process.env.NODE_ENV !== "test") {
    const { startPaymentConsumer } = require("./src/consumers/paymentConsumer");
    startPaymentConsumer().catch(err => console.error("payment consumer failed", err));
  }
  