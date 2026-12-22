import { Router } from "express";
import {
  addAdminUpdate,
  getAllReports,
  getDashboard,
  updatePriority,
  updateStatus,
} from "../controller/adminController.js";
import { isAdmin, isAuthenticated } from "../utils/auth.js";

const adminRouter = Router();

// every admin route needs login + admin role (checked on the server)
adminRouter.use(isAuthenticated, isAdmin);

adminRouter.route("/dashboard").get(getDashboard);
adminRouter.route("/reports").get(getAllReports);
adminRouter.route("/report/:id/status").patch(updateStatus);
adminRouter.route("/report/:id/priority").patch(updatePriority);
adminRouter.route("/report/:id/update").post(addAdminUpdate);

export default adminRouter;
