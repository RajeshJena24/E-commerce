import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protectRoute = async (req, res, next) => {
  try {
    let token;

    // ✅ Try to get token from cookie
    if (req.cookies && req.cookies.jwt) {
      token = req.cookies.jwt;
      console.log("🔐 Token from Cookie:", token);
    }

    // ✅ Or from Authorization header
    else if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
      console.log("🛡️ Token from Header:", token);
    }

    if (!token) {
      return res.status(401).json({ message: "Unauthorized - No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId).select("-password");
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user; // attach user to request

    next();
  } catch (error) {
    console.error("🔴 User Middleware Error:", error.message);
    return res.status(401).json({ message: "Unauthorized - Invalid token" });
  }
};
