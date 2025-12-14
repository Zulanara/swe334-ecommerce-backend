const Brand = require("../models/brand");

async function createBrand(req, res, next) {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Брендийн нэр шаардлагатай"
      });
    }

    const brand = await Brand.create({ name });

    res.status(201).json({
      success: true,
      data: brand
    });
  } catch (err) {
    next(err);
  }
}

async function updateBrand(req, res, next) {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const brand = await Brand.updateById(id, { name });

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Бренд олдсонгүй"
      });
    }

    res.status(200).json({
      success: true,
      data: brand
    });
  } catch (err) {
    next(err);
  }
}

async function deleteBrand(req, res, next) {
  try {
    const { id } = req.params;

    const brand = await Brand.deleteById(id);

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Бренд олдсонгүй"
      });
    }

    res.status(200).json({
      success: true,
      message: "Бренд амжилттай устлаа"
    });
  } catch (err) {
    next(err);
  }
}

async function getAllBrands(req, res, next) {
  try {
    const brands = await Brand.getAll();
    res.status(200).json({
      success: true,
      data: brands
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createBrand,
  updateBrand,
  deleteBrand,
  getAllBrands
};
