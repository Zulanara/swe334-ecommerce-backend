const db = require("../db");

module.exports = {
  // Get variants for a product
  getByProductId: (productId) =>
    db.query(
      `SELECT 
         v.id,
         v.sku,
         v.attributes,
         v.price_modifier,
         i.quantity AS stock
       FROM product_variants v
       LEFT JOIN inventory i ON i.variant_id = v.id
       WHERE v.product_id = $1`,
      [productId]
    ),

  // Create variant
  create: ({ product_id, sku, attributes, price_modifier }) =>
    db.query(
      `INSERT INTO product_variants 
        (product_id, sku, attributes, price_modifier)
       VALUES ($1,$2,$3,$4)
       RETURNING *`,
      [product_id, sku, attributes, price_modifier]
    ),

  // Create inventory record (called after variant creation)
  createInventory: (variant_id, quantity) =>
    db.query(
      `INSERT INTO inventory (variant_id, quantity)
       VALUES ($1,$2)`,
      [variant_id, quantity]
    ),

  // Update stock
  updateStock: (variant_id, quantity) =>
    db.query(
      `UPDATE inventory
       SET quantity = $1, updated_at = NOW()
       WHERE variant_id = $2`,
      [quantity, variant_id]
    ),

  // Delete variant (cascade deletes inventory)
  delete: (id) =>
    db.query(
      `DELETE FROM product_variants WHERE id = $1`,
      [id]
    )
};
