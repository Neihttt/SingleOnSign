const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

// Lấy danh sách user
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ success: false, message: "Lỗi server." });
  }
};

// Tạo user mới
exports.createUser = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password)
    return res.json({ success: false, message: "Vui lòng nhập đủ thông tin." });

  try {
    const existUser = await User.findOne({ username });
    if (existUser)
      return res.json({ success: false, message: "Username đã tồn tại." });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      password: hashedPassword,
    });

    await newUser.save();
    res.json({ success: true, message: "Tạo user thành công!" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Lỗi server." });
  }
};

// Cập nhật user
exports.updateUser = async (req, res) => {
  const { username, password } = req.body;

  try {
    const updateData = {};
    if (username) updateData.username = username;
    if (password) updateData.password = await bcrypt.hash(password, 10);

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
      }
    ).select("-password");

    if (!updatedUser)
      return res.json({ success: false, message: "Không tìm thấy user." });

    res.json({ success: true, user: updatedUser });
  } catch (err) {
    res.status(500).json({ success: false, message: "Lỗi server." });
  }
};

// Xóa user
exports.deleteUser = async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser)
      return res.json({ success: false, message: "Không tìm thấy user." });

    res.json({ success: true, message: "Xóa user thành công!" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Lỗi server." });
  }
};
