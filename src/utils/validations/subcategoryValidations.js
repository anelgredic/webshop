const { check } = require("express-validator");

const createSubcategory = [
  check("categoryId").notEmpty().withMessage("The category ID is required.").bail().isInt().withMessage("The category ID must be a positive number."),
  check("name").trim().notEmpty().withMessage("The name is required.").bail().isLength({ min: 3 }).withMessage("The name field must contain at least 3 characters."),
];
const subcategoryId = [check("subcategoryId").notEmpty().withMessage("The subcategory ID is required.").bail().isInt().withMessage("The subcategory ID must be a positive number.")];

const updateSubcategory = [
  check("subcategoryId").notEmpty().withMessage("The subcategory ID is required.").bail().isInt().withMessage("The subcategory ID must be a positive number."),
  check("categoryId").notEmpty().withMessage("The category ID is required.").bail().isInt().withMessage("The category ID must be a positive number."),
  check("name").trim().notEmpty().withMessage("The name is required.").bail().isLength({ min: 3 }).withMessage("The name field must contain at least 3 characters."),
];

module.exports = {
  createSubcategory,
  subcategoryId,
  updateSubcategory,
};
