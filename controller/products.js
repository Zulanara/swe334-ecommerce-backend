class ProductController {
  constructor(model) {
    this.model = model;
  }

  // GET /products?page=0&limit=10
  async getProducts(req, res, next) {
    try {
      const page = parseInt(req.query.page) || 0;
      const limit = parseInt(req.query.limit) || 10;
      const offset = page * limit;

      const result = await this.model.getAll(limit, offset);

      res.status(200).json({
        success: true,
        data: result.rows,
        page,
        limit
      });
    } catch (err) {
      next(err);
    }
  }

  // GET /products/:id
  async getProductById(req, res, next) {
    try {
      const result = await this.model.getById(req.params.id);
      const product = result.rows[0];

      if (!product) {
        return res.status(404).json({
          success: false,
          error: `Product with id ${req.params.id} not found`
        });
      }

      res.status(200).json({
        success: true,
        data: product
      });
    } catch (err) {
      next(err);
    }
  }

  // POST /products
 // POST /products
async createProduct(req, res, next) {
  try {
    const { name, description, category_id, brand_id } = req.body;

    // 🔥 PRICE SANITIZE
    const rawPrice = req.body.price;

    const price = Number(
      typeof rawPrice === "string"
        ? rawPrice.replace(/,/g, "")
        : rawPrice
    );

    if (isNaN(price)) {
      return res.status(400).json({
        success: false,
        message: "Invalid price format"
      });
    }

    const image = req.file
      ? req.file.filename
      : req.body.image || null;

    const result = await this.model.create({
      name,
      price,
      description,
      category_id,
      brand_id,
      image
    });

    res.status(201).json({
      success: true,
      data: result.rows[0]
    });
  } catch (err) {
    next(err);
  }
}


  // PUT /products/:id
  async updateProduct(req, res, next) {
    try {
      const { name, price, description, category_id, brand_id } = req.body;

      const result = await this.model.update(req.params.id, {
        name,
        price,
        description,
        category_id,
        brand_id
      });

      if (result.rowCount === 0) {
        return res.status(404).json({
          success: false,
          error: `Product with id ${req.params.id} not found`
        });
      }

      res.status(200).json({
        success: true,
        message: "Product updated successfully"
      });
    } catch (err) {
      next(err);
    }
  }

  // DELETE /products/:id (soft delete)
  async deleteProduct(req, res, next) {
    try {
      await this.model.softDelete(req.params.id);

      res.status(200).json({
        success: true,
        message: "Product deleted successfully"
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = ProductController;
