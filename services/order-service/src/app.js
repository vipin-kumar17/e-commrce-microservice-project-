const express = require('express')
const cors = require('cors')
const logger = require('../middleware/logger')
const orderRoutes = require('./routes/orderroutes')



const app = express()

app.use(cors())
app.use(express.json())
app.use(logger)


app.use('/api/orders', orderRoutes)

if (process.env.NODE_ENV !== "test") {
    require("./config/db")();
  }
  


module.exports = app 