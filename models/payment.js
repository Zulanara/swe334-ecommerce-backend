const { pool } = require("../db");

const Payment = {
  // USER: get my payments
  findByUser: async (user_id) => {
    const result = await pool.query(
      `SELECT 
         p.id,
         p.order_id,
         p.method,
         p.status,
         p.paid_at,
         o.total
       FROM payments p
       JOIN orders o ON o.id = p.order_id
       WHERE o.user_id = $1
       ORDER BY p.paid_at DESC`,
      [user_id]
    );
    return result.rows;
  },

  // ADMIN: all payments
  findAll: async () => {
    const result = await pool.query(
      `SELECT 
         p.id,
         p.order_id,
         p.method,
         p.status,
         p.paid_at,
         o.user_id,
         o.total
       FROM payments p
       JOIN orders o ON o.id = p.order_id
       ORDER BY p.paid_at DESC`
    );
    return result.rows;
  },

  updateStatus: async (id, status) => {
    return pool.query(
      `UPDATE payments SET status = $1 WHERE id = $2`,
      [status, id]
    );
  },

  remove: async (id) => {
    return pool.query(
      `DELETE FROM payments WHERE id = $1`,
      [id]
    );
  }
};

module.exports = Payment;
