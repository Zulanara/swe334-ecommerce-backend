const { pool } = require("../db");
const roles = require("../config/roles");

const tableName = "users";

// 🔹 Get all active users (admin only)
async function getAllUsers() {
  const result = await pool.query(
    `SELECT id, email, role, is_active, created_at
     FROM ${tableName}
     WHERE is_active = true`
  );
  return result.rows;
}

// 🔹 Get user by ID
async function getUserById(id) {
  const result = await pool.query(
    `SELECT id, email, role, is_active, created_at
     FROM ${tableName}
     WHERE id = $1`,
    [id]
  );
  return result.rows[0];
}

// 🔹 Get user by email (login)
async function getUserByEmail(email) {
  const result = await pool.query(
    `SELECT * FROM ${tableName}
     WHERE email = $1 AND is_active = true`,
    [email]
  );
  return result.rows[0];
}

// 🔹 Create new user (register)
async function createUser({ email, password, role }) {
  const result = await pool.query(
    `INSERT INTO ${tableName} (email, password, role)
     VALUES ($1, $2, $3)
     RETURNING id, email, role, created_at`,
    [email, password, role || roles.USER]
  );
  return result.rows[0];
}

// 🔹 Update user (admin or self)
async function updateUser(id, dto) {
  const fields = [];
  const values = [];
  let i = 1;

  for (const [key, value] of Object.entries(dto)) {
    fields.push(`${key} = $${i}`);
    values.push(value);
    i++;
  }

  if (fields.length === 0) return null;

  const query = `
    UPDATE ${tableName}
    SET ${fields.join(", ")}
    WHERE id = $${i}
    RETURNING id, email, role, is_active
  `;
  values.push(id);

  const result = await pool.query(query, values);
  return result.rows[0];
}

// 🔹 Soft delete user (recommended)
async function deactivateUser(id) {
  const result = await pool.query(
    `UPDATE ${tableName}
     SET is_active = false
     WHERE id = $1
     RETURNING id, email, is_active`,
    [id]
  );
  return result.rows[0];
}

// 🔹 Update password
async function updatePassword(id, newPassword) {
  const result = await pool.query(
    `UPDATE ${tableName}
     SET password = $1
     WHERE id = $2
     RETURNING id, email`,
    [newPassword, id]
  );
  return result.rows[0];
}

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  deactivateUser,
  updatePassword
};
