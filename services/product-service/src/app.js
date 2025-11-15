const express = require('express')
const cors = require('cors')
require('dotenv').config()

const ProductRoutes = require('./routes/productRoutes')

const app = express()

app.use(cors())
app.use(express.json())


app.use('/api/products', ProductRoutes)

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
  });

module.exports = app 