const express = require("express");
const { body } = require("express-validator");
const userController = require("../controllers/userController");
const validate = require("../middleware/validate");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

const registerValidation = [
  body("name")
    .trim()
    .isLength({ min: 2 }).withMessage("Name must contain at least 2 characters"),
  body("email")
    .trim()
    .isEmail().withMessage("Please enter a valid email address")
    .normalizeEmail(),
  body("password")
    .isLength({ min: 6 }).withMessage("Password must contain at least 6 characters")
];

const loginValidation = [
  body("email").trim().isEmail().withMessage("Please enter a valid email address").normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required")
];

const updateValidation = [
  body("name").optional().trim().isLength({ min: 2 }).withMessage("Name must contain at least 2 characters"),
  body("email").optional().trim().isEmail().withMessage("Please enter a valid email address").normalizeEmail()
];

// Public routes
router.post("/register", registerValidation, validate, userController.registerUser);
router.post("/login", loginValidation, validate, userController.loginUser);

// Protected CRUD routes: a valid JWT is required
router.get("/", protect, userController.getAllUsers);
router.get("/:id", protect, userController.getUser);
router.put("/:id", protect, updateValidation, validate, userController.updateUser);
router.delete("/:id", protect, userController.deleteUser);

module.exports = router;
