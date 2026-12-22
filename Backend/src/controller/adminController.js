import expressAsyncHandler from "express-async-handler";
import { Report, User } from "../schema/model.js";
import { priorities, statuses } from "../schema/reportSchema.js";
import buildReportFilter from "../utils/buildReportFilter.js";

export const getDashboard = expressAsyncHandler(async (req, res) => {
  const totalReports = await Report.countDocuments();
  const totalUsers = await User.countDocuments({ role: "user" });

  const byStatus = await Report.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);
  const byCategory = await Report.aggregate([
    { $group: { _id: "$category", count: { $sum: 1 } } },
  ]);
  const byPriority = await Report.aggregate([
    { $group: { _id: "$priority", count: { $sum: 1 } } },
  ]);

  const recentReports = await Report.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .populate("reportedBy", "fullName");

  res.status(200).json({
    success: true,
    message: "Dashboard read successfully",
    result: {
      totalReports: totalReports,
      totalUsers: totalUsers,
      byStatus: byStatus,
      byCategory: byCategory,
      byPriority: byPriority,
      recentReports: recentReports,
    },
  });
});

export const getAllReports = expressAsyncHandler(async (req, res) => {
  const filter = buildReportFilter(req.query);
  const result = await Report.find(filter)
    .sort({ createdAt: -1 })
    .populate("reportedBy", "fullName email phone");

  res.status(200).json({
    success: true,
    message: "All reports read successfully",
    result: result,
  });
});

export const updateStatus = expressAsyncHandler(async (req, res) => {
  const { status, note } = req.body;

  if (!statuses.includes(status)) {
    res.status(400);
    throw new Error(`Status must be one of: ${statuses.join(", ")}`);
  }

  const report = await Report.findById(req.params.id);
  if (!report) {
    res.status(404);
    throw new Error("Report not found");
  }

  report.status = status;
  report.statusHistory.push({
    status: status,
    note: note || "",
    changedBy: req.user._id,
  });
  await report.save();

  res.status(200).json({
    success: true,
    message: "Status updated successfully",
    result: report,
  });
});

export const updatePriority = expressAsyncHandler(async (req, res) => {
  const { priority } = req.body;

  if (!priorities.includes(priority)) {
    res.status(400);
    throw new Error(`Priority must be one of: ${priorities.join(", ")}`);
  }

  const report = await Report.findByIdAndUpdate(
    req.params.id,
    { priority: priority },
    { new: true },
  );
  if (!report) {
    res.status(404);
    throw new Error("Report not found");
  }

  res.status(200).json({
    success: true,
    message: "Priority updated successfully",
    result: report,
  });
});

export const addAdminUpdate = expressAsyncHandler(async (req, res) => {
  const { message } = req.body;

  if (!message || !String(message).trim()) {
    res.status(400);
    throw new Error("message is required");
  }

  const report = await Report.findById(req.params.id);
  if (!report) {
    res.status(404);
    throw new Error("Report not found");
  }

  report.adminUpdates.push({
    message: String(message).trim(),
    updatedBy: req.user._id,
  });
  await report.save();

  res.status(201).json({
    success: true,
    message: "Update added successfully",
    result: report,
  });
});
