const { check } = require("express-validator");

const createCategory = [check("name").trim().notEmpty().withMessage("The name is required.").bail().isLength({ min: 3 }).withMessage("The name field must contain at least 3 characters.")];
const categoryId = [check("categoryId").notEmpty().withMessage("The category ID is required.").bail().isInt().withMessage("The category ID must be a positive number.")];

const updateCategory = [
  check("name").trim().notEmpty().withMessage("The name is required.").bail().isLength({ min: 3 }).withMessage("The name field must contain at least 3 characters."),
  check("categoryId").notEmpty().withMessage("The category ID is required.").bail().isInt().withMessage("The category ID must be a positive number."),
];

module.exports = {
  createCategory,
  categoryId,
  updateCategory,
};
