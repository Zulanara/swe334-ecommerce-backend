const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { pool } = require("../db");
const mailer = require("../config/mail");

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

/**
 * REGISTER
 * POST /api/auth/register
 */
async function register(req, res) {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Имэйл болон нууц үг заавал шаардлагатай" });
    }

    const existingUser = await User.getUserByEmail(email);
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Имэйл бүртгэлтэй байна" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.createUser({
      email,
      password: hashedPassword,
      role: role || "user",
    });

    res.status(201).json({
      message: "Хэрэглэгч амжилттай бүртгэгдлээ",
      user: newUser,
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Бүртгэл амжилтгүй боллоо" });
  }
}

/**
 * LOGIN
 * POST /api/auth/login
 */
async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Имэйл болон нууц үг шаардлагатай" });
    }

    const user = await User.getUserByEmail(email);
    if (!user) {
      return res
        .status(401)
        .json({ message: "Имэйл эсвэл нууц үг буруу" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "Имэйл эсвэл нууц үг буруу" });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role, // STRING ROLE
      },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Нэвтрэлт амжилттай",
      token,
      role: user.role,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Нэвтрэх үед алдаа гарлаа" });
  }
}

/**
 * PROFILE
 * GET /api/auth/profile
 */
async function profile(req, res) {
  try {
    const user = await User.getUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "Хэрэглэгч олдсонгүй" });
    }

    res.json(user);
  } catch (err) {
    console.error("Profile error:", err);
    res.status(500).json({ message: "Профайл авахад алдаа гарлаа" });
  }
}

async function getAllUsers(req, res) {
  const users = await User.getAllUsers();
  res.json(users);
}

/**
 * FORGOT PASSWORD (EMAIL OTP – placeholder)
 */
async function forgotPassword(req, res) {
  try {
    const { email } = req.body;

    const user = await User.getUserByEmail(email);
    if (!user) {
      return res.status(404).json({ message: "Имэйл олдсонгүй" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await pool.query(
      `INSERT INTO password_resets (user_id, otp, expires_at)
       VALUES ($1, $2, $3)`,
      [user.id, otp, expiresAt]
    );

    await mailer.sendMail({
      to: email,
      subject: "Password Reset OTP",
      html: `<h2>OTP Code: ${otp}</h2><p>Valid for 10 minutes</p>`
    });

    res.json({ message: "OTP код имэйлээр илгээгдлээ" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "OTP илгээхэд алдаа гарлаа" });
  }
}

/**
 * RESET PASSWORD
 */
async function resetPassword(req, res) {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await User.getUserByEmail(email);
    if (!user) {
      return res.status(404).json({ message: "Хэрэглэгч олдсонгүй" });
    }

    const otpRes = await pool.query(
      `SELECT * FROM password_resets
       WHERE user_id = $1
         AND otp = $2
         AND expires_at > NOW()
       ORDER BY created_at DESC
       LIMIT 1`,
      [user.id, otp]
    );

    if (otpRes.rows.length === 0) {
      return res.status(400).json({ message: "OTP буруу эсвэл хугацаа дууссан" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await User.updatePassword(user.id, hashedPassword);

    await pool.query(
      "DELETE FROM password_resets WHERE user_id = $1",
      [user.id]
    );

    res.json({ message: "Нууц үг амжилттай шинэчлэгдлээ" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Нууц үг солиход алдаа гарлаа" });
  }
}

//User deactivates//
async function deactivateUser(req, res) {
  try {
    const user = await User.deactivateUser(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      message: "User deactivated successfully",
      user
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to deactivate user" });
  }
}

module.exports = {
  register,
  login,
  profile,
  forgotPassword,
  resetPassword,
  deactivateUser
};
