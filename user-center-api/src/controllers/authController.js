const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

exports.loginUser = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });
    if (!user)
      return res.json({ success: false, message: "User không tồn tại." });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.json({ success: false, message: "Sai mật khẩu." });

    res.json({ success: true, user: { username: user.username } });
  } catch (err) {
    res.status(500).json({ success: false, message: "Lỗi server." });
  }
};
