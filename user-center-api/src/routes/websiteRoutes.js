const express = require("express");
const router = express.Router();
const websiteController = require("../controllers/websiteController");
const apiKeyMiddleware = require("../middlewares/apiKeyMiddleware");

// Lấy tất cả website
router.get("/", apiKeyMiddleware, websiteController.getAllWebsites);

// Tạo website mới
router.post("/", apiKeyMiddleware, websiteController.createWebsite);

// Xoá website theo ID
router.delete("/:id", apiKeyMiddleware, websiteController.deleteWebsite);

// Cập nhật website theo ID
router.put("/:id", apiKeyMiddleware, websiteController.updateWebsite);

module.exports = router;
