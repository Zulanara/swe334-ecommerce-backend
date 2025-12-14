const { pool } = require("../db");

module.exports = {
  // Get all active categories (with parent info)
  getAll: async () => {
    const result = await pool.query(
      `SELECT 
         c.id,
         c.name,
         c.parent_id,
         p.name AS parent_name
       FROM categories c
       LEFT JOIN categories p ON c.parent_id = p.id
       WHERE c.is_active = true
       ORDER BY c.id`
    );
    return result;
  },

  // Get category by ID
  getById: async (id) => {
    const result = await pool.query(
      `SELECT *
       FROM categories
       WHERE id = $1 AND is_active = true`,
      [id]
    );
    return result;
  },

  // Create category
  create: async ({ name, parent_id }) => {
    const result = await pool.query(
      `INSERT INTO categories (name, parent_id)
       VALUES ($1, $2)
       RETURNING *`,
      [name, parent_id || null]
    );
    return result;
  },

  // Update category
  update: async (id, { name, parent_id }) => {
    const result = await pool.query(
      `UPDATE categories
       SET name = $1,
           parent_id = $2
       WHERE id = $3 AND is_active = true`,
      [name, parent_id || null, id]
    );
    return result;
  },

  // Soft delete category
  softDelete: async (id) => {
    const result = await pool.query(
      `UPDATE categories
       SET is_active = false
       WHERE id = $1`,
      [id]
    );
    return result;
  }
};
