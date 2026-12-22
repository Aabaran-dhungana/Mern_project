import { Router } from "express";
import {
  getMe,
  loginUser,
  registerUser,
} from "../controller/userController.js";
import { isAuthenticated } from "../utils/auth.js";

const userRouter = Router();

userRouter.route("/register").post(registerUser);
userRouter.route("/login").post(loginUser);
userRouter.route("/me").get(isAuthenticated, getMe);

export default userRouter;
