const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const apiKeyMiddleware = require("../middlewares/apiKeyMiddleware");

// Lấy danh sách user
router.get("/", apiKeyMiddleware, userController.getAllUsers);

// Tạo user mới
router.post("/", apiKeyMiddleware, userController.createUser);

// Cập nhật user
router.put("/:id", apiKeyMiddleware, userController.updateUser);

// Xóa user
router.delete("/:id", apiKeyMiddleware, userController.deleteUser);

module.exports = router;
