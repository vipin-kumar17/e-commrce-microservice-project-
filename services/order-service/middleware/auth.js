const jwt = require("jsonwebtoken");
module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // ✅ For Testing Environment, allow dummy token
  if (process.env.NODE_ENV === "test") {
    return next();
  }

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized!" });
  }

  const token = authHeader.split(" ")[1];
  // TODO: actual jwt verification later :)
  if (!token) {
    return res.status(403).json({ message: "Forbidden!" });
  }

  next();
}    
