const { pool } = require("../db");

const Cart = {
  // Get or create active cart
  getOrCreateCart: async (user_id) => {
    const res = await pool.query(
      `SELECT * FROM carts WHERE user_id=$1 AND status='active'`,
      [user_id]
    );

    if (res.rows.length) return res.rows[0];

    const created = await pool.query(
      `INSERT INTO carts (user_id) VALUES ($1) RETURNING *`,
      [user_id]
    );
    return created.rows[0];
  },

  // Get cart details
  getCartDetails: async (cart_id) => {
    const res = await pool.query(
      `SELECT
         ci.id,
         ci.quantity,
         pv.id AS variant_id,
         pv.attributes,
         p.name,
         p.price,
         pv.price_modifier,
         i.quantity AS stock
       FROM cart_items ci
       JOIN product_variants pv ON ci.variant_id = pv.id
       JOIN products p ON pv.product_id = p.id
       JOIN inventory i ON i.variant_id = pv.id
       WHERE ci.cart_id = $1`,
      [cart_id]
    );
    return res.rows;
  },

  // Add item (VARIANT-based)
  addItem: async (cart_id, variant_id, quantity) => {
    const stockRes = await pool.query(
      `SELECT quantity FROM inventory WHERE variant_id=$1`,
      [variant_id]
    );

    if (!stockRes.rows.length) throw new Error("Variant not found");
    if (stockRes.rows[0].quantity < quantity)
      throw new Error("Not enough stock");

    const existing = await pool.query(
      `SELECT * FROM cart_items
       WHERE cart_id=$1 AND variant_id=$2`,
      [cart_id, variant_id]
    );

    if (existing.rows.length) {
      return pool.query(
        `UPDATE cart_items
         SET quantity = quantity + $1
         WHERE cart_id=$2 AND variant_id=$3
         RETURNING *`,
        [quantity, cart_id, variant_id]
      );
    }

    return pool.query(
      `INSERT INTO cart_items (cart_id, variant_id, quantity)
       VALUES ($1,$2,$3)
       RETURNING *`,
      [cart_id, variant_id, quantity]
    );
  },

  updateItem: (id, quantity) =>
    pool.query(
      `UPDATE cart_items SET quantity=$1 WHERE id=$2 RETURNING *`,
      [quantity, id]
    ),

  removeItem: (id) =>
    pool.query(`DELETE FROM cart_items WHERE id=$1`, [id]),

  clearCart: (cart_id) =>
    pool.query(`DELETE FROM cart_items WHERE cart_id=$1`, [cart_id]),
};

module.exports = Cart;
