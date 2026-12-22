import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

// Backend/uploads folder
const currentFolder = path.dirname(fileURLToPath(import.meta.url));
export const uploadFolder = path.join(currentFolder, "..", "..", "uploads");
fs.mkdirSync(uploadFolder, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadFolder);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e6);
    cb(null, uniqueName + path.extname(file.originalname).toLowerCase());
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    const error = new Error("Only image files are allowed");
    error.status = 400;
    cb(error);
  }
};

// use upload.single("image") in the router
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
});

// delete an old image from the uploads folder
export const removeImage = (imagePath) => {
  if (!imagePath) return;
  const filePath = path.join(uploadFolder, path.basename(imagePath));
  fs.unlink(filePath, () => {});
};

export default upload;
