const { pool } = require("../db");

const OrderItem = {
  insertOrderItem: async ({ order_id, product_id, quantity, price }) => {
    const result = await pool.query(
      `INSERT INTO order_items (order_id, product_id, quantity, price)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [order_id, product_id, quantity, price]
    );
    return result;
  }
};

module.exports = OrderItem;
