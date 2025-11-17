const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.isAuth = (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({
        status: false,
        message: "No token, authorization denied",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRETKEY);

    req.userId = decoded.id;
    next();
  } catch (error) {
    console.log("Auth Error:", error);
    return res.status(401).json({
      status: false,
      message: "Invalid or expired token",
    });
  }
};
