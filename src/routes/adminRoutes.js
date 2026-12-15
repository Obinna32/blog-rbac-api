const express = require("express");
const protect = require("../middleware/protect");
const authorize = require("../middleware/authorize");
const { listUsers, changeRole } = require("../controllers/adminController");
const router = express.Router();

//Every route in this file: must be logged in AND have user:manage
router.use(protect, authorize('user:manage'));

router.get("/users", listUsers);

router.patch("/users/:id/role", changeRole);
router.patch("/users/:id/status", changeStatus);

module.exports = router;