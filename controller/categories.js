const Category = require("../models/category");

// GET /categories
exports.getCategories = async (req, res, next) => {
  try {
    const result = await Category.getAll();
    res.status(200).json({
      success: true,
      data: result.rows
    });
  } catch (err) {
    next(err);
  }
};

// GET /categories/:id
exports.getCategory = async (req, res, next) => {
  try {
    const result = await Category.getById(req.params.id);
    const category = result.rows[0];

    if (!category) {
      return res.status(404).json({
        success: false,
        error: "Category not found"
      });
    }

    res.status(200).json({
      success: true,
      data: category
    });
  } catch (err) {
    next(err);
  }
};

// POST /categories (ADMIN)
exports.createCategory = async (req, res, next) => {
  try {
    const { name, parent_id } = req.body;

    const result = await Category.create({ name, parent_id });

    res.status(201).json({
      success: true,
      data: result.rows[0]
    });
  } catch (err) {
    next(err);
  }
};

// PUT /categories/:id (ADMIN)
exports.updateCategory = async (req, res, next) => {
  try {
    const { name, parent_id } = req.body;

    const result = await Category.update(req.params.id, { name, parent_id });

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        error: "Category not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Category updated successfully"
    });
  } catch (err) {
    next(err);
  }
};

// DELETE /categories/:id (ADMIN - soft delete)
exports.deleteCategory = async (req, res, next) => {
  try {
    await Category.softDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Category deleted successfully"
    });
  } catch (err) {
    next(err);
  }
};
