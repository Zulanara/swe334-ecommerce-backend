const { pool } = require("../db");

const Brand = {
  // Create brand
  create: async ({ name }) => {
    const result = await pool.query(
      `INSERT INTO brands (name)
       VALUES ($1)
       RETURNING *`,
      [name]
    );
    return result.rows[0];
  },

  // Update brand
  updateById: async (id, { name }) => {
    const result = await pool.query(
      `UPDATE brands
       SET name = $1
       WHERE id = $2 AND is_active = true
       RETURNING *`,
      [name, id]
    );
    return result.rows[0];
  },

  // Soft delete brand
  deleteById: async (id) => {
    const result = await pool.query(
      `UPDATE brands
       SET is_active = false
       WHERE id = $1
       RETURNING *`,
      [id]
    );
    return result.rows[0];
  },

  // Get all active brands (PUBLIC)
  getAll: async () => {
    const result = await pool.query(
      `SELECT *
       FROM brands
       WHERE is_active = true
       ORDER BY id`
    );
    return result.rows;
  },

  // Get brand by ID
  getById: async (id) => {
    const result = await pool.query(
      `SELECT *
       FROM brands
       WHERE id = $1 AND is_active = true`,
      [id]
    );
    return result.rows[0];
  }
};

module.exports = Brand;
