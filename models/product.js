const { pool } = require("../db");

module.exports = {
  // Get all active products (basic list)
getAll: (limit, offset) =>
  pool.query(
    `SELECT p.*, b.name AS brand, c.name AS category
     FROM products p
     LEFT JOIN brands b ON p.brand_id = b.id
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.is_active = true
     ORDER BY p.created_at DESC
     LIMIT $1 OFFSET $2`,
    [limit, offset]
  ),


  // Get single product with variants & inventory
  getById: (id) =>
    pool.query(
      `SELECT 
         p.*,
         b.name AS brand,
         c.name AS category,
         json_agg(
           json_build_object(
             'variant_id', v.id,
             'sku', v.sku,
             'attributes', v.attributes,
             'price_modifier', v.price_modifier,
             'stock', i.quantity
           )
         ) AS variants
       FROM products p
       LEFT JOIN brands b ON p.brand_id = b.id
       LEFT JOIN categories c ON p.category_id = c.id
       LEFT JOIN product_variants v ON v.product_id = p.id
       LEFT JOIN inventory i ON i.variant_id = v.id
       WHERE p.id = $1
       GROUP BY p.id, b.name, c.name`,
      [id]
    ),

  // Create product
  create: ({ name, description, price, category_id, brand_id, image }) =>
    pool.query(
      `INSERT INTO products 
        (name, description, price, category_id, brand_id, image)
       VALUES ($1,$2,$3,$4,$5,$6)
       RETURNING *`,
      [name, description, price, category_id, brand_id, image]
    ),

  // Update product
  update: (id, data) =>
    pool.query(
      `UPDATE products
       SET 
         name = $1,
         description = $2,
         price = $3,
         category_id = $4,
         brand_id = $5
       WHERE id = $6`,
      [
        data.name,
        data.description,
        data.price,
        data.category_id,
        data.brand_id,
        id
      ]
    ),

  // Soft delete product
  softDelete: (id) =>
    pool.query("UPDATE products SET is_active = false WHERE id = $1", [id])
};
