const { pool } = require("../db");

const Log = {
  create: async ({ error_type, endpoint, method, user_id, ip }) => {
    await pool.query(
      `INSERT INTO logs 
       (error_type, endpoint, method, user_id, ip)
       VALUES ($1,$2,$3,$4,$5)`,
      [
        error_type,
        endpoint,
        method,
        user_id || null,
        ip || null
      ]
    );
  },

  // Admin: get all logs
  getAll: async () => {
    const result = await pool.query(
      `SELECT *
       FROM logs
       ORDER BY created_at DESC`
    );
    return result.rows;
  }
};

module.exports = Log;
