import { model } from "mongoose";
import userSchema from "./userSchema.js";
import reportSchema from "./reportSchema.js";

export const User = model("users", userSchema);
export const Report = model("reports", reportSchema);
