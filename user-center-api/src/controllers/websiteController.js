const Website = require("../models/websiteModel");

// Lấy danh sách tất cả website
exports.getAllWebsites = async (req, res) => {
  try {
    const websites = await Website.find();
    res.json(websites);
  } catch (err) {
    res.status(500).json({ success: false, message: "Lỗi server." });
  }
};

// Tạo website mới
exports.createWebsite = async (req, res) => {
  try {
    const { name, url, apikey } = req.body;
    const newWebsite = await Website.create({ name, url, apikey });
    res.json({ success: true, data: newWebsite });
  } catch (err) {
    res.status(500).json({ success: false, message: "Tạo website thất bại." });
  }
};

// Xoá website theo ID
exports.deleteWebsite = async (req, res) => {
  try {
    await Website.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Xoá website thành công." });
  } catch (err) {
    res.status(500).json({ success: false, message: "Xoá website thất bại." });
  }
};

// Cập nhật website theo ID
exports.updateWebsite = async (req, res) => {
  try {
    const updatedWebsite = await Website.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ success: true, data: updatedWebsite });
  } catch (err) {
    res.status(500).json({ success: false, message: "Cập nhật thất bại." });
  }
};
