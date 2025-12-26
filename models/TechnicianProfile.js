const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const TechnicianProfile = sequelize.define("TechnicianProfile", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
  },

  bio: {
    type: DataTypes.TEXT,
  },

  experienceYears: {
    type: DataTypes.INTEGER,
  },

  skills: {
    type: DataTypes.STRING, // "massage,physio,rehab"
  },

  certificate: {
    type: DataTypes.STRING, // file path / url
  },
}, {
  tableName: "technician_profiles",
  timestamps: true,
});

module.exports = TechnicianProfile;
