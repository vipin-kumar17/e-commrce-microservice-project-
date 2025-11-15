const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    // ✅ Token retrieve from both places
    let token =
      req.cookies?.accessToken ||
      req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(403).json({ message: "Access Denied ❌" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = { id: decoded.id };
    next();
  } catch (error) {
    return res.status(403).json({ message: "Access Denied ❌" });
  }
};

module.exports = auth;
