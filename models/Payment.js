const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Payment = sequelize.define("Payment", {
  jobId: DataTypes.INTEGER,
  userId: DataTypes.INTEGER,
  technicianId: DataTypes.INTEGER,

  amount: DataTypes.FLOAT,

  method: {
    type: DataTypes.ENUM("transfer", "stripe"),
  },

  status: {
    type: DataTypes.ENUM("pending", "paid", "released"),
    defaultValue: "pending",
  },
}, {
  tableName: "payments",
  timestamps: true,
});

module.exports = Payment;
