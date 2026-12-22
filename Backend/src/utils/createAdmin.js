// run this once to make an admin account:
//   npm run admin
//   npm run admin -- myadmin@mail.com mypassword
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import connectToDb from "../connectToDb/connectToDb.js";
import { User } from "../schema/model.js";

const email = (process.argv[2] || "admin@communityfix.com").toLowerCase();
const password = process.argv[3] || "admin123";

const createAdmin = async () => {
  await connectToDb();
  if (mongoose.connection.readyState !== 1) {
    process.exit(1);
  }

  const oldUser = await User.findOne({ email: email });
  if (oldUser) {
    oldUser.role = "admin";
    await oldUser.save();
    console.log(`${email} already existed and is now an admin`);
  } else {
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
      fullName: "CommunityFix Admin",
      email: email,
      password: hashedPassword,
      phone: "9800000000",
      role: "admin",
    });
    console.log(`Admin created. Email: ${email}  Password: ${password}`);
  }

  await mongoose.disconnect();
};

createAdmin();
