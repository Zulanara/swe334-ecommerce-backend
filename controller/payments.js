const Payment = require("../models/payment");

/* =========================
   USER: MY PAYMENTS
========================= */
exports.getMyPayments = async (req, res, next) => {
  try {
    const payments = await Payment.findByUser(req.user.id);

    res.status(200).json({
      success: true,
      data: payments
    });
  } catch (err) {
    next(err);
  }
};

/* =========================
   ADMIN: ALL PAYMENTS
========================= */
exports.getAllPayments = async (req, res, next) => {
  try {
    const payments = await Payment.findAll();

    res.status(200).json({
      success: true,
      data: payments
    });
  } catch (err) {
    next(err);
  }
};

/* =========================
   ADMIN: UPDATE STATUS
========================= */
exports.updatePaymentStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    await Payment.updateStatus(req.params.id, status);

    res.status(200).json({
      success: true,
      message: "Payment status updated"
    });
  } catch (err) {
    next(err);
  }
};

/* =========================
   ADMIN: DELETE
========================= */
exports.deletePayment = async (req, res, next) => {
  try {
    await Payment.remove(req.params.id);

    res.status(200).json({
      success: true,
      message: "Payment deleted"
    });
  } catch (err) {
    next(err);
  }
};
