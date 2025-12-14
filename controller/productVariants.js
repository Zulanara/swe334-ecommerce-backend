class ProductVariantController {
  constructor(model) {
    this.model = model;
  }

  // GET /products/:id/variants
  async getVariants(req, res, next) {
    try {
      const result = await this.model.getByProductId(req.params.id);
      res.status(200).json({
        success: true,
        data: result.rows
      });
    } catch (err) {
      next(err);
    }
  }

  // POST /variants
  async createVariant(req, res, next) {
    try {
      const { product_id, sku, attributes, price_modifier, quantity } = req.body;

      const variantResult = await this.model.create({
        product_id,
        sku,
        attributes,
        price_modifier
      });

      const variant = variantResult.rows[0];

      await this.model.createInventory(variant.id, quantity);

      res.status(201).json({
        success: true,
        data: variant
      });
    } catch (err) {
      next(err);
    }
  }

  // PUT /variants/:id/stock
  async updateStock(req, res, next) {
    try {
      const { quantity } = req.body;
      await this.model.updateStock(req.params.id, quantity);

      res.status(200).json({
        success: true,
        message: "Stock updated"
      });
    } catch (err) {
      next(err);
    }
  }

  // DELETE /variants/:id
  async deleteVariant(req, res, next) {
    try {
      await this.model.delete(req.params.id);
      res.status(200).json({
        success: true,
        message: "Variant deleted"
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = ProductVariantController;
