// utils/jwtUtils.js
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, username: user.username, role: user.role }, // Payload (Thông tin người dùng)
    process.env.JWT_SECRET, // Khoá bí mật từ biến môi trường
    { expiresIn: "1h" } // Token hết hạn sau 1 giờ
  );
};

module.exports = generateToken;
