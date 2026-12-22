// every error thrown in the controllers comes here
const errorHandler = (err, req, res, next) => {
  let status = err.status || (res.statusCode >= 400 ? res.statusCode : 500);
  let message = err.message || "Something went wrong";

  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(", ");
  }
  if (err.name === "CastError") {
    status = 400;
    message = "Invalid id";
  }
  if (err.code === 11000) {
    status = 400;
    message = "Email is already registered";
  }
  if (err.name === "MulterError") {
    status = 400;
    message =
      err.code === "LIMIT_FILE_SIZE"
        ? "Image must be smaller than 2MB"
        : err.message;
  }

  res.status(status).json({
    success: false,
    message: message,
  });
};

export default errorHandler;
