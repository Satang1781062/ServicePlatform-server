const sequelize = require("../config/db");
const User = require("./User");
const UserProfile = require("./UserProfile");
const TechnicianProfile = require("./TechnicianProfile");
const Job = require("./Job");
const Payment = require("./Payment");

// =====================
// Profile Relations
// =====================
User.hasOne(UserProfile, { foreignKey: "userId", onDelete: "CASCADE" });
UserProfile.belongsTo(User, { foreignKey: "userId" });

User.hasOne(TechnicianProfile, { foreignKey: "userId", onDelete: "CASCADE" });
TechnicianProfile.belongsTo(User, { foreignKey: "userId" });

// =====================
// Job Relations
// =====================

// ลูกค้าโพสงาน
User.hasMany(Job, {
  foreignKey: "customerId",
  as: "customerJobs",
});
Job.belongsTo(User, {
  foreignKey: "customerId",
  as: "customer",
});

// ช่างรับงาน
User.hasMany(Job, {
  foreignKey: "technicianId",
  as: "technicianJobs",
});
Job.belongsTo(User, {
  foreignKey: "technicianId",
  as: "technician",
});

// =====================
// Payment Relations
// =====================
Job.hasOne(Payment, { foreignKey: "jobId", onDelete: "CASCADE" });
Payment.belongsTo(Job, { foreignKey: "jobId" });

User.hasMany(Payment, { foreignKey: "userId" });
Payment.belongsTo(User, { foreignKey: "userId" });

module.exports = {
  sequelize,
  User,
  UserProfile,
  TechnicianProfile,
  Job,
  Payment,
};
