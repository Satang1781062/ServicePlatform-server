const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User, UserProfile, TechnicianProfile } = require("../models");

const createToken = (user) =>
  jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const exist = await User.findOne({ where: { email } });
    if (exist) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hash,
      role: role || "user",
    });

    // create profile auto
    if (user.role === "user") {
      await UserProfile.create({ userId: user.id });
    }

    if (user.role === "technician") {
      await TechnicianProfile.create({ userId: user.id });
    }

    res.status(201).json({
      message: "Register success",
      token: createToken(user),
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({
      message: "Login success",
      token: createToken(user),
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
