require("dotenv").config();
const express = require("express");
const { connectDB } = require("./db");

const logger = require("./middleware/logger");
const routes = require("./routes");

const PORT = 5000;
const app = express();

// ================= BODY =================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

// ================= LOGGER =================
app.use(logger);

// ================= ROUTES =================
app.use("/api", routes);

// ✅ TEST ERROR ROUTE (BEFORE ERROR HANDLER)
app.get("/error-test", (req, res, next) => {
  next(new Error("Test error logging"));
});

// ================= ERROR HANDLER (ALWAYS LAST) =================
const errorHandler = require("./middleware/error");
app.use(errorHandler);

// ================= START SERVER =================
(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
  }
})();

module.exports = app;
