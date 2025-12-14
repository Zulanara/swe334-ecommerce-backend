const { pool } = require("../db");

const Order = {
  createFromCart: async (user_id) => {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      const cartRes = await client.query(
        `SELECT * FROM carts WHERE user_id = $1 AND status = 'active'`,
        [user_id]
      );
      if (cartRes.rows.length === 0) throw new Error("Cart is empty");

      const cart = cartRes.rows[0];

      const itemsRes = await client.query(
        `SELECT
           ci.variant_id,
           ci.quantity,
           p.price,
           pv.price_modifier,
           i.quantity AS stock
         FROM cart_items ci
         JOIN product_variants pv ON ci.variant_id = pv.id
         JOIN products p ON pv.product_id = p.id
         JOIN inventory i ON i.variant_id = pv.id
         WHERE ci.cart_id = $1`,
        [cart.id]
      );

      if (itemsRes.rows.length === 0) throw new Error("Cart is empty");

      let total = 0;
      for (const item of itemsRes.rows) {
        total += (Number(item.price) + Number(item.price_modifier || 0)) * item.quantity;
      }

      const orderRes = await client.query(
        `INSERT INTO orders (user_id, total, status)
         VALUES ($1,$2,'pending')
         RETURNING *`,
        [user_id, total]
      );

      const order = orderRes.rows[0];

      for (const item of itemsRes.rows) {
        await client.query(
          `INSERT INTO order_items (order_id, variant_id, quantity, price)
           VALUES ($1,$2,$3,$4)`,
          [
            order.id,
            item.variant_id,
            item.quantity,
            Number(item.price) + Number(item.price_modifier || 0)
          ]
        );
      }

      await client.query(
        `UPDATE carts SET status='converted' WHERE id=$1`,
        [cart.id]
      );

      await client.query(
        `INSERT INTO payments (order_id, method, status)
         VALUES ($1,'card','paid')`,
        [order.id]
      );

      await client.query("COMMIT");
      return order;
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  },

  getUserOrders: async (user_id) => {
    const res = await pool.query(
      `SELECT * FROM orders WHERE user_id=$1 ORDER BY created_at DESC`,
      [user_id]
    );
    return res.rows;
  },

  findAllForAdmin: async () => {
    const res = await pool.query(
      `SELECT o.*, u.email
       FROM orders o
       JOIN users u ON u.id=o.user_id
       ORDER BY o.created_at DESC`
    );
    return res.rows;
  },

  updateStatus: async (id, status) => {
    return pool.query(
      `UPDATE orders SET status=$1 WHERE id=$2`,
      [status, id]
    );
  }
};

module.exports = Order;
