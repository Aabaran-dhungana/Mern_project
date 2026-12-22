import jwt from "jsonwebtoken";
import expressAsyncHandler from "express-async-handler";
import { User } from "../schema/model.js";

// in a real project this secret is kept in a .env file
const secretKey = process.env.JWT_SECRET || "communityfix_secret_key";

// make a token that is valid for 7 days
export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, secretKey, { expiresIn: "7d" });
};

// middleware: user must be logged in
export const isAuthenticated = expressAsyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401);
    throw new Error("Please login first");
  }

  const token = authHeader.split(" ")[1];
  let decoded;
  try {
    decoded = jwt.verify(token, secretKey);
  } catch (error) {
    res.status(401);
    throw new Error("Invalid or expired token, please login again");
  }

  const user = await User.findById(decoded.id).select("-password");
  if (!user) {
    res.status(401);
    throw new Error("User no longer exists");
  }

  req.user = user; // controllers can now use req.user
  next();
});

// middleware: user must be an admin (always place it after isAuthenticated)
export const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403);
    throw new Error("Only admin can do this");
  }
};
