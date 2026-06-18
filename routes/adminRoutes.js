const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const adminController = require("../controllers/adminController");

router.get(
    "/users",
    authMiddleware,
    adminMiddleware,
    adminController.getAllUsers
);

router.get(
    "/todos",
    authMiddleware,
    adminMiddleware,
    adminController.getAllTodos
);

module.exports = router;