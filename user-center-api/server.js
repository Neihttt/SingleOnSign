const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require("./src/routes/authRoutes");
const userRoutes = require("./src/routes/userRoutes");
const websiteRoutes = require("./src/routes/websiteRoutes"); // 👈 thêm route website

app.use("/api/auth", authRoutes); // login -> POST /api/auth/login
app.use("/api/users", userRoutes); // get/add/delete user -> /api/users
app.use("/api/websites", websiteRoutes); // 👈 thêm đường dẫn website -> /api/websites

// Connect DB và khởi động server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Kết nối MongoDB thành công!");
    app.listen(process.env.PORT, () => {
      console.log(
        `🚀 Server đang chạy tại http://localhost:${process.env.PORT}`
      );
    });
  })
  .catch((err) => console.error("❌ Lỗi kết nối MongoDB:", err));
