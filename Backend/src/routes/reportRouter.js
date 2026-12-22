import { Router } from "express";
import {
  createReport,
  deleteReport,
  readMyReports,
  readReports,
  readSpecificReport,
  updateReport,
} from "../controller/reportController.js";
import { isAuthenticated } from "../utils/auth.js";
import upload from "../utils/upload.js";

const reportRouter = Router();

reportRouter
  .route("/")
  .post(isAuthenticated, upload.single("image"), createReport)
  .get(readReports);

// must be above "/:id" otherwise "myreports" is treated as an id
reportRouter.route("/myreports").get(isAuthenticated, readMyReports);

reportRouter
  .route("/:id")
  .get(readSpecificReport)
  .patch(isAuthenticated, upload.single("image"), updateReport)
  .delete(isAuthenticated, deleteReport);

export default reportRouter;
