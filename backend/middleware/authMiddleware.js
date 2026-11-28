const jwt = require("jsonwebtoken");

exports.isAuthenticated = async (req, res, next) => {
  try {
    // 1. Extract token strictly from httpOnly cookie or Authorization header (NEVER a hardcoded fallback)
    const token =
      req.cookies?.token ||
      req.header("Authorization")?.replace(/^Bearer\s+/i, "").trim();

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    // 2. Verify token signature & expiration
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    next();
  } catch (error) {
    const isExpired = error.name === "TokenExpiredError";
    return res.status(401).json({
      success: false,
      message: isExpired
        ? "Session expired. Please login again."
        : "Invalid or unauthorized token",
    });
  }
};

// Instructor middleware
exports.isInstructor = (req, res, next) => {
  try {
    if (req.user?.role?.toLowerCase() !== "instructor") {
      return res.status(403).json({
        success: false,
        message: "Only instructors can access this resource",
      });
    }
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Authorization check failed",
    });
  }
};

// Student middleware
exports.isStudent = (req, res, next) => {
  try {
    if (req.user?.role?.toLowerCase() !== "student") {
      return res.status(403).json({
        success: false,
        message: "Only students can access this resource",
      });
    }
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Authorization check failed",
    });
  }
};

// Admin middleware
exports.isAdmin = (req, res, next) => {
  try {
    if (req.user?.role?.toLowerCase() !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admins can access this resource",
      });
    }
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Authorization check failed",
    });
  }
};