const { Payment } = require("../models/Payment");

exports.createPayment = async (req, res) => {
  try {
    const payment = await Payment.create({
      ...req.body,
      userId: req.user.id,
      status: "paid",
    });

    res.status(201).json(payment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
