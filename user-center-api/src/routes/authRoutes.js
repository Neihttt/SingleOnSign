const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const apiKeyMiddleware = require("../middlewares/apiKeyMiddleware");

router.post("/login", apiKeyMiddleware, authController.loginUser);

module.exports = router;
