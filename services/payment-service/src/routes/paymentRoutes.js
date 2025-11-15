const express = require("express");
const router = express.Router();
const { createPayment, processOrderEvent } = require("../controllers/paymentsController");

router.post("/", createPayment);           
router.post("/process-order", processOrderEvent); 

module.exports = router;
