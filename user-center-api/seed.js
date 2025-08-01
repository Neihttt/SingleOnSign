const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./src/models/userModel");

// Kết nối DB
mongoose
  .connect("mongodb://localhost:27017/usercenter")
  .then(async () => {
    console.log("✅ Kết nối MongoDB thành công!");

    // Tạo user mới
    const username = "admin";
    const password = "123456";
    const hashedPassword = await bcrypt.hash(password, 10);

    const userExists = await User.findOne({ username });
    if (userExists) {
      console.log("⚠️ User đã tồn tại.");
      process.exit();
    }

    await User.create({ username, password: hashedPassword });
    console.log(`✅ Tạo user ${username} thành công!`);

    process.exit();
  })
  .catch((err) => console.error("❌ Lỗi kết nối MongoDB:", err));
