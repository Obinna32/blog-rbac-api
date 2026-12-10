const express = require("express");
const { register, login, getMe } = require("../controllers/authController");
const protect = require("../middleware/protect");

const router = express.Router();

router.post("/register", register);
router.post("/login", login)
router.post("/me", protect, getMe);

module.exports = router;