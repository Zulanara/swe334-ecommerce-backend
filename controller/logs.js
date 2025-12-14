const Log = require("../models/log");

exports.getLogs = async (req, res, next) => {
  try {
    const logs = await Log.getAll();

    res.status(200).json({
      success: true,
      data: logs
    });
  } catch (err) {
    next(err);
  }
};
