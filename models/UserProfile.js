const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const UserProfile = sequelize.define("UserProfile", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
  },

  address: {
    type: DataTypes.TEXT,
  },

  phone: {
    type: DataTypes.STRING,
  },

  city: {
    type: DataTypes.STRING,
  },

  postcode: {
    type: DataTypes.STRING,
  },
}, {
  tableName: "user_profiles",
  timestamps: true,
});

module.exports = UserProfile;
