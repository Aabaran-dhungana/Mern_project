import expressAsyncHandler from "express-async-handler";
import bcrypt from "bcrypt";
import { User } from "../schema/model.js";
import { generateToken } from "../utils/auth.js";

export const registerUser = expressAsyncHandler(async (req, res) => {
  const { fullName, email, password, phone } = req.body;

  if (!fullName || !email || !password || !phone) {
    res.status(400);
    throw new Error("fullName, email, password and phone are required");
  }
  if (String(password).length < 6) {
    res.status(400);
    throw new Error("Password must be at least 6 characters");
  }

  const cleanEmail = String(email).toLowerCase().trim();
  const oldUser = await User.findOne({ email: cleanEmail });
  if (oldUser) {
    res.status(400);
    throw new Error("Email is already registered");
  }

  const hashedPassword = await bcrypt.hash(String(password), 10);

  // role is always "user" here, nobody can make themselves admin from the form
  const result = await User.create({
    fullName: fullName,
    email: cleanEmail,
    password: hashedPassword,
    phone: phone,
    role: "user",
  });

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    result: {
      _id: result._id,
      fullName: result.fullName,
      email: result.email,
      phone: result.phone,
      role: result.role,
    },
  });
});

export const loginUser = expressAsyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("email and password are required");
  }

  const user = await User.findOne({ email: String(email).toLowerCase().trim() });
  if (!user) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(String(password), user.password);
  if (!isMatch) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  const token = generateToken(user._id);

  res.status(200).json({
    success: true,
    message: "Login successful",
    result: {
      token: token,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    },
  });
});

export const getMe = expressAsyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: "User read successfully",
    result: req.user,
  });
});
