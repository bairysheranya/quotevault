// middleware/errorHandler.js — Centralised error handling middleware
const errorHandler = (err, req, res, next) => {
  // Log error stack in development only
  if (process.env.NODE_ENV === "development") {
    console.error("💥 Error:", err.stack);
  } else {
    console.error("💥 Error:", err.message);
  }

  // Mongoose duplicate key error (code 11000)
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      error: "This quote already exists in your history.",
      code: "DUPLICATE_QUOTE",
    });
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      error: messages.join(". "),
      code: "VALIDATION_ERROR",
    });
  }

  // Mongoose bad ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      error: "Invalid quote ID format.",
      code: "INVALID_ID",
    });
  }

  // Default to 500 server error
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || "Internal server error",
    code: err.code || "SERVER_ERROR",
  });
};

module.exports = errorHandler;
