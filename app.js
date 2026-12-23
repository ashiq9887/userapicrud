const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "User Management API is running",
    data: null
  });
});

app.use("/api/users", userRoutes);

// Unknown route handler
app.use((req, res, next) => {
  const error = new Error("Route not found");
  error.statusCode = 404;
  next(error);
});

// Centralized error handler (keep this after routes)
app.use(errorMiddleware);

module.exports = app;
