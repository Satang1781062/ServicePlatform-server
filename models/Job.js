const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Job = sequelize.define(
  "Job",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    description: DataTypes.TEXT,
    address: DataTypes.TEXT,
    price: DataTypes.FLOAT,

    status: {
      type: DataTypes.ENUM("open", "assigned", "completed"),
      defaultValue: "open",
    },

    // 🔥 แก้ตรงนี้
    customerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    technicianId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: "jobs",
    timestamps: true,
  }
);

module.exports = Job;
