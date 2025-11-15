require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");


connectDB();

const PORT = process.env.PORT || 5004;
app.listen(PORT, () =>
  console.log(`✅ Auth Service Running on PORT ${PORT}`)
);
