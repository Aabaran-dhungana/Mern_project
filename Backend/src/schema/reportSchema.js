import { Schema } from "mongoose";

// these lists are also used in the controllers to validate data
export const categories = [
  "Road Damage",
  "Garbage",
  "Streetlight",
  "Drainage",
  "Water Supply",
  "Public Infrastructure",
  "Public Safety",
  "Other",
];
export const priorities = ["Low", "Medium", "High"];
export const statuses = [
  "Pending",
  "Under Review",
  "In Progress",
  "Resolved",
  "Rejected",
];

const reportSchema = Schema(
  {
    title: {
      type: String,
      required: [true, "title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "description is required"],
      trim: true,
    },
    category: {
      type: String,
      enum: categories,
      required: [true, "category is required"],
    },
    image: {
      type: String,
      default: "",
    },
    location: {
      type: String,
      required: [true, "location is required"],
      trim: true,
    },
    wardNumber: {
      type: Number,
      required: [true, "wardNumber is required"],
    },
    priority: {
      type: String,
      enum: priorities,
      default: "Medium",
    },
    status: {
      type: String,
      enum: statuses,
      default: "Pending",
    },
    reportedBy: {
      type: Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    // messages written by the admin so the user can see progress
    adminUpdates: [
      {
        message: String,
        updatedBy: { type: Schema.Types.ObjectId, ref: "users" },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    // every status change is saved here
    statusHistory: [
      {
        status: String,
        note: String,
        changedBy: { type: Schema.Types.ObjectId, ref: "users" },
        changedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }, // adds createdAt and updatedAt automatically
);

export default reportSchema;
