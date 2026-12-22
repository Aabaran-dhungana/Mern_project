import expressAsyncHandler from "express-async-handler";
import { Report } from "../schema/model.js";
import { removeImage } from "../utils/upload.js";
import buildReportFilter from "../utils/buildReportFilter.js";

export const createReport = expressAsyncHandler(async (req, res) => {
  const { title, description, category, location, wardNumber, priority } =
    req.body;

  if (!title || !description || !category || !location || !wardNumber) {
    res.status(400);
    throw new Error(
      "title, description, category, location and wardNumber are required",
    );
  }
  if (Number(wardNumber) < 1) {
    res.status(400);
    throw new Error("Ward number must be 1 or more");
  }

  const result = await Report.create({
    title: title,
    description: description,
    category: category,
    location: location,
    wardNumber: Number(wardNumber),
    priority: priority || "Medium",
    image: req.file ? `/uploads/${req.file.filename}` : "",
    reportedBy: req.user._id,
    statusHistory: [
      {
        status: "Pending",
        note: "Report submitted",
        changedBy: req.user._id,
      },
    ],
  });

  res.status(201).json({
    success: true,
    message: "Report created successfully",
    result: result,
  });
});

// anyone can read reports; supports ?search= &category= &status=
export const readReports = expressAsyncHandler(async (req, res) => {
  const filter = buildReportFilter(req.query);
  const result = await Report.find(filter)
    .sort({ createdAt: -1 })
    .populate("reportedBy", "fullName");

  res.status(200).json({
    success: true,
    message: "Reports read successfully",
    result: result,
  });
});

export const readMyReports = expressAsyncHandler(async (req, res) => {
  const result = await Report.find({ reportedBy: req.user._id }).sort({
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    message: "Your reports read successfully",
    result: result,
  });
});

export const readSpecificReport = expressAsyncHandler(async (req, res) => {
  const result = await Report.findById(req.params.id)
    .populate("reportedBy", "fullName")
    .populate("adminUpdates.updatedBy", "fullName");

  if (!result) {
    res.status(404);
    throw new Error("Report not found");
  }

  res.status(200).json({
    success: true,
    message: "Report read successfully",
    result: result,
  });
});

export const updateReport = expressAsyncHandler(async (req, res) => {
  const report = await Report.findById(req.params.id);

  if (!report) {
    res.status(404);
    throw new Error("Report not found");
  }
  if (report.reportedBy.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("You can only edit your own reports");
  }
  if (report.status !== "Pending") {
    res.status(400);
    throw new Error("Only pending reports can be edited");
  }

  // only these fields can be changed by the user (not status, not reportedBy)
  const { title, description, category, location, wardNumber, priority } =
    req.body;
  if (title) report.title = title;
  if (description) report.description = description;
  if (category) report.category = category;
  if (location) report.location = location;
  if (wardNumber) report.wardNumber = Number(wardNumber);
  if (priority) report.priority = priority;

  if (req.file) {
    removeImage(report.image);
    report.image = `/uploads/${req.file.filename}`;
  }

  await report.save();

  res.status(200).json({
    success: true,
    message: "Report updated successfully",
    result: report,
  });
});

export const deleteReport = expressAsyncHandler(async (req, res) => {
  const report = await Report.findById(req.params.id);

  if (!report) {
    res.status(404);
    throw new Error("Report not found");
  }

  const isOwner = report.reportedBy.toString() === req.user._id.toString();
  const isAdminUser = req.user.role === "admin";

  if (!isOwner && !isAdminUser) {
    res.status(403);
    throw new Error("You can only delete your own reports");
  }
  // a resident can delete only before work starts, or after it is rejected
  if (
    !isAdminUser &&
    report.status !== "Pending" &&
    report.status !== "Rejected"
  ) {
    res.status(400);
    throw new Error("This report is already being handled and cannot be deleted");
  }

  removeImage(report.image);
  await Report.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: "Report deleted successfully",
    result: report,
  });
});
