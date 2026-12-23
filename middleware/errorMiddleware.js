const errorMiddleware = (error, req, res, next) => {
  console.error(error);

  // Invalid MongoDB document ID
  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID",
      data: null
    });
  }

  // Duplicate value, such as an email already in the database
  if (error.code === 11000) {
    return res.status(400).json({
      success: false,
      message: "Email is already registered",
      data: null
    });
  }

  // Mongoose validation error
  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: Object.values(error.errors).map((item) => item.message).join(", "),
      data: null
    });
  }

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? "Internal server error" : error.message,
    data: null
  });
};

module.exports = errorMiddleware;
