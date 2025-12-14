const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || "postgres",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "NewStrongPassword123!",
  options: "-c search_path=ecommerce"
});

async function connectDB() {
  try {
    await pool.query("SELECT 1");
    console.log("✅ Database connected (schema: ecommerce)");
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1);
  }
}

module.exports = { pool, connectDB };
