import mongoose from "mongoose";

const connectToDb = async () => {
  try {
    await mongoose.connect(
      process.env.MONGO_URL || "mongodb://localhost:27017/communityfix",
    );
    console.log("Connected to db");
  } catch (error) {
    console.log("Could not connect to db:", error.message);
  }
};

export default connectToDb;
