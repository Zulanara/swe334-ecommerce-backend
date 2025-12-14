const fs = require("fs");
const path = require("path");
const Log = require("../models/log");
const logDir = path.join(process.cwd(), "logs");
const logFilePath = path.join(process.cwd(), "logs", "error.log");

function writeToFile(logText) {
  fs.appendFile(logFilePath, logText, (err) => {
    if (err) {
      console.error("❌ Failed to write error.log:", err.message);
    }
  });
}

module.exports = async (err, req, res, next) => {
  const time = new Date().toISOString();
  const status = err.statusCode || 500;

  // =========================
  // FORMAT LOG (AS YOU WANT)
  // =========================
  const logText = `
==============================
Time: ${time}
Method: ${req.method}
URL: ${req.originalUrl}
Status: ${status}
Message: ${err.message}
Stack:
${err.stack}
==============================
`;

  // 📝 Write to error.log
  writeToFile(logText);

  // 🗄 Save to DB (logs table)
  try {
    await Log.create({
      error_type: err.name || "Error",
      message: err.message,
      endpoint: req.originalUrl,
      method: req.method,
      user_id: req.user ? req.user.id : null,
      ip: req.ip
    });
  } catch (dbErr) {
    console.error("❌ Failed to save log in DB:", dbErr.message);
  }

  // 📤 Response
  res.status(status).json({
    success: false,
    message: err.message || "Server error"
  });
};

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

function writeToFile(logText) {
  fs.appendFile(logFilePath, logText, (err) => {
    if (err) {
      console.error("❌ Failed to write error.log:", err.message);
    }
  });
}
