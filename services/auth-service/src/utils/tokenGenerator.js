const jwt = require("jsonwebtoken");

exports.generateTokens = (userId) => {
  return jwt.sign(
    { id: userId }, // ✅ id include
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};
