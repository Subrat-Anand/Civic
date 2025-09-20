const jwt = require("jsonwebtoken");

const Protect = (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SCERET);
    req.user = {
      id: decoded.id,
      role: decoded.role || "citizen", // default role citizen
    };
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid token" });
  }
};

// Admin Role Check
const AdminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied: Admins only" });
  }
  next();
};

module.exports = { Protect, AdminOnly };
