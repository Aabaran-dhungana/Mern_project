// make express app
// attach port to it

import express, { json } from "express";
import cors from "cors";
import connectToDb from "./src/connectToDb/connectToDb.js";
import userRouter from "./src/routes/userRouter.js";
import reportRouter from "./src/routes/reportRouter.js";
import adminRouter from "./src/routes/adminRouter.js";
import { uploadFolder } from "./src/utils/upload.js";
import errorHandler from "./src/utils/errorHandler.js";

let app = express();

app.listen(8000, () => {
  console.log(`<---- Application is listening at 8000 ---->`);
  connectToDb();
});

app.use(cors());
app.use(json()); //make our system capable to take json data , always place it at top
app.use("/uploads", express.static(uploadFolder)); // so images can be opened in the browser

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CommunityFix API is running",
  });
});

app.use("/user", userRouter);
app.use("/report", reportRouter);
app.use("/admin", adminRouter);

// error handler must be placed after all routers
app.use(errorHandler);
