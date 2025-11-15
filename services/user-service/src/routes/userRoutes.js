const express = require("express");
const { register, login, getprofile } = require("../controllers/userController");
const { protect } = require("../middlewares/authMiddlewares");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", protect, getprofile);

module.exports = router;
